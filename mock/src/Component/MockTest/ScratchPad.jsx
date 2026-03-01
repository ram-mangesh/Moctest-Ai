import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const ScratchPad = () => {
  const { t } = useTranslation();
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [tool, setTool] = useState("pen");

  const startDraw = (e) => {
    setDrawing(true);
    draw(e);
  };

  const endDraw = () => {
    setDrawing(false);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
  };

  const draw = (e) => {
    if (!drawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.lineWidth = tool === "eraser" ? 20 : 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = tool === "eraser" ? "#fff" : "#000";

    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const clearBoard = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div className="border rounded p-2 bg-white shadow">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setTool("pen")}
          className={`px-2 py-1 rounded ${
            tool === "pen"
              ? "bg-blue-500 text-white"
              : "bg-gray-200"
          }`}
        >
          ✏️ {t("mock.pencil")}
        </button>

        <button
          onClick={() => setTool("eraser")}
          className={`px-2 py-1 rounded ${
            tool === "eraser"
              ? "bg-red-500 text-white"
              : "bg-gray-200"
          }`}
        >
          🧽 {t("mock.eraser")}
        </button>

        <button
          onClick={clearBoard}
          className="px-2 py-1 rounded bg-gray-300"
        >
          🗑 {t("mock.clear")}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={300}
        height={400}
        className="border bg-white cursor-crosshair"
        onMouseDown={startDraw}
        onMouseUp={endDraw}
        onMouseMove={draw}
        onMouseLeave={endDraw}
      />
    </div>
  );
};

export default ScratchPad;