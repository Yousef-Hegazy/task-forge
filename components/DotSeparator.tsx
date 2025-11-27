import { cn } from "@/lib/utils";

interface DottedSeparatorProps {
  className?: string;
  color?: string;
  height?: string;
  dotSize?: string;
  gapSize?: string;
  direction?: "horizontal" | "vertical";
}

const DotSeparator = ({
  className,
  color = "#d4d4d8",
  height = "2px",
  dotSize = "2px",
  gapSize = "6px",
  direction = "horizontal",
}: DottedSeparatorProps) => {
  return (
    <div
      className={cn({
        "flex w-full items-center": direction === "horizontal",
        "flex h-full flex-col items-center": direction === "vertical",
        className,
      })}
    >
      <div
        className={cn({
          grow: direction === "horizontal",
          "grow-0": direction === "vertical",
        })}
        style={{
          width: direction === "horizontal" ? "100%" : height,
          height: direction === "horizontal" ? height : "100%",
          backgroundImage: `radial-gradient(circle, ${color} 25%, transparent 25%)`,
          backgroundSize: direction === "horizontal" ? `${parseInt(dotSize) + parseInt(gapSize)}px ${height}` : `${height} ${parseInt(dotSize) + parseInt(gapSize)}px`,
          backgroundRepeat: direction === "horizontal" ? "repeat-x" : "repeat-y",
          backgroundPosition: "center",
        }}
      />
    </div>
  );
};

export default DotSeparator;
