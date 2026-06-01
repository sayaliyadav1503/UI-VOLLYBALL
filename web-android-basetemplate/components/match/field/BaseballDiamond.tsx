import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Stop,
} from "react-native-svg";

import { useTheme } from "@/theme/themeContext";

import PlayerMarker from "./PlayerMarker";
import BaseRunners from "./BaseRunners";

import { BaseballPosition, FieldRunner } from "./BaseballFieldTypes";

type Props = {
  colors: any;
  themeColors: any;

  runnerOnFirst: FieldRunner;
  runnerOnSecond: FieldRunner;
  runnerOnThird: FieldRunner;

  onMoveRunnerFromFirst?: () => void;
  onMoveRunnerFromSecond?: () => void;
  onMoveRunnerFromThird?: () => void;
};

type PathCommand =
  | {
      type: "M" | "L";
      x: number;
      y: number;
    }
  | {
      type: "Q";
      x1: number;
      y1: number;
      x: number;
      y: number;
    }
  | {
      type: "Z";
    };

export default function BaseballDiamond({
  colors,
  themeColors,
  runnerOnFirst,
  runnerOnSecond,
  runnerOnThird,
  onMoveRunnerFromFirst,
  onMoveRunnerFromSecond,
  onMoveRunnerFromThird,
}: Props) {
  const theme = useTheme();
  const diamond = theme.layout.baseballDiamond;

  const width = diamond.viewBoxWidth;
  const height = diamond.viewBoxHeight;
  const shape = diamond.shape;

  const x = (value: number) => value * width;
  const y = (value: number) => value * height;

  const transformY = y(diamond.transformYRatio);

  const toPoints = (points: { x: number; y: number }[]) =>
    points.map((point) => `${x(point.x)},${y(point.y)}`).join(" ");

  const toPath = (commands: PathCommand[]) =>
    commands
      .map((command) => {
        if (command.type === "M" || command.type === "L") {
          return `${command.type}${x(command.x)} ${y(command.y)}`;
        }

        if (command.type === "Q") {
          return `Q${x(command.x1)} ${y(command.y1)} ${x(command.x)} ${y(
            command.y
          )}`;
        }

        return "Z";
      })
      .join(" ");

  const getFill = (fill: string) => {
    if (fill === "grassLight") return colors.grassLight;
    if (fill === "grassDark") return colors.grassDark;
    if (fill === "gradient") return `url(#${diamond.gradient.id})`;

    return colors.grass;
  };

  const positions = Object.entries(diamond.positions).map(
    ([position, point]) => ({
      position: position as BaseballPosition,
      x: x(point.x),
      y: y(point.y),
    })
  );

  return (
    <Svg
      width={diamond.svgWidth}
      height={diamond.svgHeight}
      viewBox={`0 0 ${width} ${height}`}
    >
      <Defs>
        <LinearGradient
          id={diamond.gradient.id}
          x1={diamond.gradient.x1}
          y1={diamond.gradient.y1}
          x2={diamond.gradient.x2}
          y2={diamond.gradient.y2}
        >
          <Stop
            offset={diamond.gradient.startOffset}
            stopColor={colors.grassDark}
          />
          <Stop
            offset={diamond.gradient.middleOffset}
            stopColor={colors.grassLight}
          />
          <Stop
            offset={diamond.gradient.endOffset}
            stopColor={colors.grassDark}
          />
        </LinearGradient>
      </Defs>

      <G transform={`translate(0,${transformY})`}>
        <Path
          d={`M${x(shape.outfield.start.x)} ${y(
            shape.outfield.start.y
          )} Q${x(shape.outfield.curve.x)} ${y(shape.outfield.curve.y)} ${x(
            shape.outfield.end.x
          )} ${y(shape.outfield.end.y)} L${x(
            shape.outfield.rightBottom.x
          )} ${y(shape.outfield.rightBottom.y)} L${x(
            shape.outfield.leftBottom.x
          )} ${y(shape.outfield.leftBottom.y)} Z`}
          fill={colors.grass}
          stroke={colors.dirtBorder}
          strokeWidth={diamond.strokeThin}
        />

        <G opacity={diamond.stripeOpacity}>
          {shape.stripes.map((stripe, index) => (
           <Path
  key={index}
  d={toPath(stripe.d as PathCommand[])}
  fill={getFill(stripe.fill)}
/>
          ))}
        </G>

        <Polygon
          points={toPoints(shape.innerDiamond)}
          fill={colors.grass}
          opacity={diamond.innerGrassOpacity}
        />

        <Path
          d={`${toPath([
            { type: "M", ...shape.dirtOuter[0] },
            ...shape.dirtOuter.slice(1).map((point) => ({
              type: "L" as const,
              ...point,
            })),
            { type: "Z" },
          ])} ${toPath([
            { type: "M", ...shape.dirtInner[0] },
            ...shape.dirtInner.slice(1).map((point) => ({
              type: "L" as const,
              ...point,
            })),
            { type: "Z" },
          ])}`}
          fill={colors.dirt}
          fillRule={diamond.fillRule}
          stroke={colors.dirtBorder}
          strokeWidth={diamond.strokeThin}
        />

        {shape.circles.map((circle, index) => (
          <Circle
            key={index}
            cx={x(circle.cx)}
            cy={y(circle.cy)}
            r={x(circle.r)}
            fill={colors.dirtDark}
          />
        ))}

        {shape.lines.map((line, index) => (
          <Line
            key={index}
            x1={x(line.x1)}
            y1={y(line.y1)}
            x2={x(line.x2)}
            y2={y(line.y2)}
            stroke={colors.line}
            strokeWidth={diamond.strokeMedium}
          />
        ))}

        {shape.bases.map((base, index) => (
          <Polygon key={index} points={toPoints(base)} fill={colors.base} />
        ))}

        {positions.map((point) => (
          <PlayerMarker
            key={point.position}
            position={point.position}
            x={point.x}
            y={point.y}
            colors={colors}
            fieldSize={width}
          />
        ))}

        <BaseRunners
          colors={colors}
          themeColors={themeColors}
          runnerOnFirst={runnerOnFirst}
          runnerOnSecond={runnerOnSecond}
          runnerOnThird={runnerOnThird}
          onMoveRunnerFromFirst={onMoveRunnerFromFirst}
          onMoveRunnerFromSecond={onMoveRunnerFromSecond}
          onMoveRunnerFromThird={onMoveRunnerFromThird}
        />
      </G>
    </Svg>
  );
}