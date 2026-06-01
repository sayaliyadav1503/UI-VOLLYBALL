import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { useTheme } from "@/theme/themeContext";

import {
  FielderPosition,
  OutDetail,
  OutType,
  RunnerBase,
} from "@/components/match/types/outOptions";

type Props = {
  onSelect: (detail: OutDetail) => void;
  onCancel: () => void;
};

const fielders: FielderPosition[] = [
  "P",
  "C",
  "1B",
  "2B",
  "3B",
  "SS",
  "LF",
  "CF",
  "RF",
];

const outTypes: { label: string; value: OutType }[] = [
  { label: "Fly Out", value: "FLY_OUT" },
  { label: "Ground Assist", value: "GROUND_ASSIST" },
  { label: "Caught Stealing", value: "CAUGHT_STEALING" },
  { label: "Tag Out", value: "TAG_OUT" },
];

const runnerBases: { label: string; value: RunnerBase }[] = [
  { label: "Runner on 1B", value: "FIRST" },
  { label: "Runner on 2B", value: "SECOND" },
  { label: "Runner on 3B", value: "THIRD" },
];

export default function OutSlidePanel({
  onSelect,
  onCancel,
}: Props) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();

  const outColors = theme.colors.matchActions.out;
  const panel = theme.layout.slidePanel;
  const scaleBase = Math.min(width, height);

  const cardWidth = width * panel.outCardWidthRatio;
  const cardMaxHeight = height * panel.outCardMaxHeightRatio;

  const outTypeButtonMinHeight =
    scaleBase * panel.outTypeButtonMinHeightRatio;

  const outGridButtonHeight =
    scaleBase * panel.outGridButtonHeightRatio;

  const outRunnerBaseHeight =
    scaleBase * panel.outRunnerBaseHeightRatio;

  const outConfirmHeight =
    scaleBase * panel.outConfirmHeightRatio;

  const outCancelHeight =
    scaleBase * panel.outCancelHeightRatio;

  const typeButtonPaddingHorizontal =
    scaleBase * panel.typeButtonPaddingHorizontalRatio;

  const [selectedType, setSelectedType] =
    useState<OutType>("FLY_OUT");

  const [catcher, setCatcher] =
    useState<FielderPosition | null>(null);

  const [assistBy, setAssistBy] =
    useState<FielderPosition | null>(null);

  const [outBy, setOutBy] =
    useState<FielderPosition | null>(null);

  const [betweenFrom, setBetweenFrom] =
    useState<FielderPosition | null>(null);

  const [betweenTo, setBetweenTo] =
    useState<FielderPosition | null>(null);

  const [tagBy, setTagBy] =
    useState<FielderPosition | null>(null);

  const [runnerBase, setRunnerBase] =
    useState<RunnerBase | null>(null);

  const [error, setError] = useState("");

  const resetFields = () => {
    setCatcher(null);
    setAssistBy(null);
    setOutBy(null);
    setBetweenFrom(null);
    setBetweenTo(null);
    setTagBy(null);
    setRunnerBase(null);
    setError("");
  };

  const changeType = (type: OutType) => {
    setSelectedType(type);
    resetFields();
  };

  const validate = () => {
    if (selectedType === "FLY_OUT" && !catcher) {
      return "Select who caught the ball.";
    }

    if (selectedType === "GROUND_ASSIST" && (!assistBy || !outBy)) {
      return "Select assist player and out player.";
    }

    if (
      selectedType === "CAUGHT_STEALING" &&
      (!runnerBase || !betweenFrom || !betweenTo || !tagBy)
    ) {
      return "Select runner base, between players, and tag player.";
    }

    if (selectedType === "TAG_OUT" && !tagBy) {
      return "Select who tagged the runner.";
    }

    return "";
  };

  const getTitle = () => {
    if (selectedType === "FLY_OUT") return "Fly Out";
    if (selectedType === "GROUND_ASSIST") return "Ground Assist";
    if (selectedType === "CAUGHT_STEALING") return "Caught Stealing";

    return "Tag Out";
  };

  const getDescription = () => {
    if (selectedType === "FLY_OUT") {
      return `Fly out caught by ${catcher}`;
    }

    if (selectedType === "GROUND_ASSIST") {
      return `Ground ball collected by ${assistBy}, out made by ${outBy}`;
    }

    if (selectedType === "CAUGHT_STEALING") {
      return `Caught stealing between ${betweenFrom} and ${betweenTo}, tagged by ${tagBy}`;
    }

    return `Tag out by ${tagBy}`;
  };

  const confirmOut = () => {
    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    onSelect({
      type: selectedType,
      title: getTitle(),
      description: getDescription(),
      runnerBase: runnerBase || undefined,
    });

    resetFields();
    setSelectedType("FLY_OUT");
  };

  return (
    <View
      style={{
        width: cardWidth,
        maxHeight: cardMaxHeight,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.md,
      }}
    >
      <Text
        style={{
          color: theme.colors.error,
          fontSize: theme.typography.h3,
          fontFamily: theme.typography.fontFamily,
          fontWeight: theme.typography.weightBlack,
          textAlign: panel.alignCenter,
          marginBottom: theme.spacing.md,
        }}
      >
        ⚡ OUT
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: theme.spacing.md,
        }}
      >
        <View
          style={{
            flexDirection: panel.directionRow,
            flexWrap: panel.wrap,
            gap: theme.spacing.sm,
          }}
        >
          {outTypes.map((item) => (
            <Pressable
              key={item.value}
              onPress={() => changeType(item.value)}
              style={{
                width: `${panel.outTypeButtonWidthRatio * 100}%`,
                minHeight: outTypeButtonMinHeight,
                borderWidth: panel.borderWidth,
                paddingHorizontal: typeButtonPaddingHorizontal,
                alignItems: panel.alignCenter,
                justifyContent: panel.justifyCenter,
                backgroundColor:
                  selectedType === item.value
                    ? theme.colors.error
                    : outColors.background,
                borderColor: outColors.border,
                borderRadius: theme.radius.md,
              }}
            >
              <Text
                style={{
                  color:
                    selectedType === item.value
                      ? theme.colors.secondary
                      : outColors.text,
                  fontSize: theme.typography.small,
                  fontFamily: theme.typography.fontFamily,
                  fontWeight: theme.typography.weightBlack,
                  textAlign: panel.alignCenter,
                }}
              >
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {selectedType === "FLY_OUT" && (
          <Section title="Who caught the ball?">
            <FielderGrid selected={catcher} onSelect={setCatcher} />
          </Section>
        )}

        {selectedType === "GROUND_ASSIST" && (
          <>
            <Section title="Who collected / assisted?">
              <FielderGrid selected={assistBy} onSelect={setAssistBy} />
            </Section>

            <Section title="Who made the out?">
              <FielderGrid selected={outBy} onSelect={setOutBy} />
            </Section>
          </>
        )}

        {selectedType === "CAUGHT_STEALING" && (
          <>
            <Section title="Which runner is out?">
              <RunnerBaseGrid selected={runnerBase} onSelect={setRunnerBase} />
            </Section>

            <Section title="Caught between player/base 1">
              <FielderGrid selected={betweenFrom} onSelect={setBetweenFrom} />
            </Section>

            <Section title="Caught between player/base 2">
              <FielderGrid selected={betweenTo} onSelect={setBetweenTo} />
            </Section>

            <Section title="Who tagged runner?">
              <FielderGrid selected={tagBy} onSelect={setTagBy} />
            </Section>
          </>
        )}

        {selectedType === "TAG_OUT" && (
          <Section title="Tag out by whom?">
            <FielderGrid selected={tagBy} onSelect={setTagBy} />
          </Section>
        )}

        {error ? (
          <Text
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.small,
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightBlack,
              marginTop: theme.spacing.sm,
              textAlign: panel.alignCenter,
            }}
          >
            {error}
          </Text>
        ) : null}

        <Pressable
          onPress={confirmOut}
          style={{
            height: outConfirmHeight,
            backgroundColor: theme.colors.error,
            borderRadius: theme.radius.md,
            marginTop: theme.spacing.md,
            alignItems: panel.alignCenter,
            justifyContent: panel.justifyCenter,
          }}
        >
          <Text
            style={{
              color: theme.colors.secondary,
              fontSize: theme.typography.body,
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightBlack,
            }}
          >
            Confirm Out
          </Text>
        </Pressable>

        <Pressable
          onPress={onCancel}
          style={{
            height: outCancelHeight,
            borderWidth: panel.borderWidth,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
            marginTop: theme.spacing.sm,
            alignItems: panel.alignCenter,
            justifyContent: panel.justifyCenter,
          }}
        >
          <Text
            style={{
              color: theme.colors.textPrimary,
              fontSize: theme.typography.body,
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightExtraBold,
            }}
          >
            Cancel
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );

  function Section({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) {
    return (
      <View
        style={{
          marginTop: theme.spacing.md,
        }}
      >
        <Text
          style={{
            color: theme.colors.textPrimary,
            fontSize: theme.typography.small,
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weightBlack,
            marginBottom: theme.spacing.sm,
          }}
        >
          {title}
        </Text>

        {children}
      </View>
    );
  }

  function FielderGrid({
    selected,
    onSelect,
  }: {
    selected: FielderPosition | null;
    onSelect: (value: FielderPosition) => void;
  }) {
    return (
      <View
        style={{
          flexDirection: panel.directionRow,
          flexWrap: panel.wrap,
          gap: theme.spacing.sm,
        }}
      >
        {fielders.map((item) => (
          <Pressable
            key={item}
            onPress={() => {
              setError("");
              onSelect(item);
            }}
            style={{
              width: `${panel.outGridButtonWidthRatio * 100}%`,
              height: outGridButtonHeight,
              borderWidth: panel.borderWidth,
              alignItems: panel.alignCenter,
              justifyContent: panel.justifyCenter,
              backgroundColor:
                selected === item ? theme.colors.primary : outColors.background,
              borderColor: outColors.border,
              borderRadius: theme.radius.sm,
            }}
          >
            <Text
              style={{
                color:
                  selected === item ? theme.colors.secondary : outColors.text,
                fontSize: theme.typography.small,
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weightBlack,
              }}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }

  function RunnerBaseGrid({
    selected,
    onSelect,
  }: {
    selected: RunnerBase | null;
    onSelect: (value: RunnerBase) => void;
  }) {
    return (
      <View
        style={{
          flexDirection: panel.directionRow,
          flexWrap: panel.wrap,
          gap: theme.spacing.sm,
        }}
      >
        {runnerBases.map((item) => (
          <Pressable
            key={item.value}
            onPress={() => {
              setError("");
              onSelect(item.value);
            }}
            style={{
              width: `${panel.outRunnerBaseWidthRatio * 100}%`,
              height: outRunnerBaseHeight,
              borderWidth: panel.borderWidth,
              alignItems: panel.alignCenter,
              justifyContent: panel.justifyCenter,
              backgroundColor:
                selected === item.value
                  ? theme.colors.primary
                  : outColors.background,
              borderColor: outColors.border,
              borderRadius: theme.radius.sm,
            }}
          >
            <Text
              style={{
                color:
                  selected === item.value
                    ? theme.colors.secondary
                    : outColors.text,
                fontSize: theme.typography.small,
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weightBlack,
                textAlign: panel.alignCenter,
              }}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }
}