import React, { useEffect, useRef } from 'react';

interface AudioWaveformProps {
  isListening: boolean;
  analyserNode: AnalyserNode | null;
  riskScore: number;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  isListening,
  analyserNode,
  riskScore,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Light mode accent colors
      let color = '#1F5E4B'; // Deep Sage Green (safe)
      if (riskScore >= 65) {
        color = '#C84B31'; // Warm Coral / Red (danger)
      } else if (riskScore >= 35) {
        color = '#D97706'; // Soft Amber (caution)
      }

      if (isListening && analyserNode) {
        const bufferLength = analyserNode.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserNode.getByteTimeDomainData(dataArray);

        ctx.lineWidth = 3;
        ctx.strokeStyle = color;
        ctx.beginPath();

        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }

        ctx.lineTo(width, height / 2);
        ctx.stroke();

        // Frequency glow bars
        const freqData = new Uint8Array(32);
        analyserNode.getByteFrequencyData(freqData);
        const barWidth = width / 32;

        for (let i = 0; i < 32; i++) {
          const barHeight = (freqData[i] / 255) * (height / 2.5);
          ctx.fillStyle = `${color}28`; // translucent light bar
          ctx.fillRect(i * barWidth, height - barHeight, barWidth - 2, barHeight);
        }
      } else if (isListening) {
        // Simulated rhythmic sine wave if mic analyser is synthetic
        ctx.lineWidth = 3;
        ctx.strokeStyle = color;
        ctx.beginPath();

        phase += 0.08;
        for (let x = 0; x < width; x += 2) {
          const y =
            height / 2 +
            Math.sin(x * 0.04 + phase) * 16 * Math.sin(x * 0.01 + phase * 0.5);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        // Flat resting line in calm warm taupe
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#D1C7BD';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isListening, analyserNode, riskScore]);

  return (
    <div className="w-full bg-[#F5EFE6] rounded-xl p-3 border border-[#E8DFD1] shadow-inner flex flex-col items-center">
      <div className="flex items-center justify-between w-full mb-1 text-xs font-semibold tracking-wider text-[#64748B]">
        <span className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isListening
                ? riskScore >= 65
                  ? 'bg-[#C84B31] animate-ping'
                  : 'bg-[#1F5E4B] animate-pulse'
                : 'bg-[#94A3B8]'
            }`}
          />
          <span className="text-[#334155]">
            {isListening ? 'LIVE AUDIO WAVEFORM — LISTENING' : 'STANDBY — MICROPHONE PAUSED'}
          </span>
        </span>
        <span className="font-mono text-[11px] text-[#64748B]">
          {isListening ? 'ACTIVE DETECTION' : 'IDLE'}
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={76}
        className="w-full h-19 rounded-lg bg-[#FAF7F2] border border-[#E8DFD1]/60"
      />
    </div>
  );
};
