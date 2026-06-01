export const tokens = {
  colors: {
    primary: "#6366F1",
    secondary: "#F8FAFC",
    accent: "#22C55E",
    success: "#22C55E",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    textPrimary: "#0F172A",
    textSecondary: "#64748B",
    border: "#E2E8F0",
    error: "#EF4444",

    matchScreen: {
      headerColor: "#0F172A",
      sidePanel: "#9caacc",

      courtColor: {
        region1: "#b5e7a0",
        region2: "#e3eaa7",
        region3: "#eea29a",
      },

      field: {
        background: "#061526",
        grass: "#1E5A25",
        grassLight: "rgba(255,255,255,0.06)",
        grassDark: "rgba(0,0,0,0.10)",
        dirt: "#8B552B",
        dirtDark: "#6F3F1F",
        dirtBorder: "#B77A42",
        line: "#E8D9BB",
        base: "#F4F4F4",
        playerCircle: "#1F7AFF",
        playerText: "#FFFFFF",
        labelBg: "rgba(0,0,0,0.75)",
        labelText: "#FFFFFF",
      },
    },

    matchActions: {
      strike: { background: "#EF4444", text: "#FFFFFF" },
      ball: { background: "#22C55E", text: "#FFFFFF" },
      foul: { background: "#EAB308", text: "#FFFFFF" },
      hit: { background: "#22C55E", text: "#FFFFFF" },
      out: {
        background: "#ece3e0",
        text: "#e21c1c",
        border: "#6366F1",
      },
    },
  },

  typography: {
    fontFamily: "System",
    h1: 28,
    h2: 22,
    h3: 18,
    body: 16,
    small: 14,

    weightRegular: "400" as const,
    weightMedium: "600" as const,
    weightBold: "700" as const,
    weightExtraBold: "800" as const,
    weightBlack: "900" as const,
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },

  radius: {
    sm: 6,
    md: 10,
    lg: 16,
  },

  shadow: {
    light: { elevation: 2 },
    medium: { elevation: 4 },
  },

  layout: {
    actionPanelWidth: 260,
    actionButtonWidthRatio: 0.12,
    slideGap: 16,
    alignCenter: "center" as const,

    container: {
      fullFlex: 1,
    },

    sidePanel: {
      fullFlex: 1,
      overflowVisible: "visible" as const,
    },

    card: {
      fullWidth: "100%" as const,
    },

    header: {
      topRowMinHeightRatio: 0.06,
      borderBottomWidth: 1,

      directionRow: "row" as const,
      alignCenter: "center" as const,
      justifySpaceBetween: "space-between" as const,
      justifySpaceAround: "space-around" as const,

      iconBoxWidthRatio: 0.045,
      iconImageSizeRatio: 0.032,

      teamBoxMinWidthRatio: 0.055,
      teamTitleFontRatio: 0.009,
      teamNameFontRatio: 0.016,
      teamNameMarginBottomRatio: 0.0035,

      scoreFontRatio: 0.032,
      scoreMinWidthRatio: 0.034,

      dividerWidth: 1,
      dividerHeightRatio: 0.032,

      inningBoxMinWidthRatio: 0.045,
      smallLabelFontRatio: 0.0075,
      inningNumberFontRatio: 0.027,
      inningHalfFontRatio: 0.008,

      countRowHeightRatio: 0.04,

      countGapRatio: 0.0045,
      dotsGapRatio: 0.0045,

      dotSizeRatio: 0.008,
      dotBorderRadiusRatio: 0.0045,
      dotBorderWidthRatio: 0.0008,

      smallDividerWidth: 1,
      smallDividerHeightRatio: 0.018,

      transparentColor: "transparent" as const,
      resizeContain: "contain" as const,
    },

    headerActions: {
      directionRow: "row" as const,
      alignCenter: "center" as const,
      justifyCenter: "center" as const,
      buttonBorderWidth: 1,
      buttonMinWidthRatio: 0.067,
      pressedOpacity: 0.7,
      defaultOpacity: 1,
    },

    headerIcon: {
      containerMinWidthRatio: 0.045,
      imageSizeMultiplier: 2,
      alignCenter: "center" as const,
      justifyCenter: "center" as const,
      resizeMode: "contain" as const,
    },

    matchBody: {
      fullscreenBreakpoint: 1700,
      fullscreenPanelWidthRatio: 0.16,
      normalPanelWidthRatio: 0.21,

      fullFlex: 1,
      fullHeight: "100%" as const,

      directionRow: "row" as const,

      overflowVisible: "visible" as const,
      overflowHidden: "hidden" as const,

      alignCenter: "center" as const,
      justifyFlexStart: "flex-start" as const,

      leftZIndex: 10,
      centerZIndex: 1,
      rightZIndex: 2,
    },

    scoreboard: {
      titleLetterSpacingRatio: 0.0007,
      titleMarginBottomRatio: 0.004,

      tableBorderWidth: 1,
      tableOverflow: "hidden" as const,

      rowMinHeightRatio: 0.015,
      rowDirection: "row" as const,
      rowAlignCenter: "center" as const,
      rowBorderBottomWidth: 0.5,

      labelCellWidthRatio: 0.043,
      labelCellPaddingRatio: 0.004,

      cellWidthRatio: 0.015,
      totalCellWidthRatio: 0.026,

      textAlignCenter: "center" as const,
    },

    slideAnimation: {
      panelWidthRatio: 0.22,
      duration: 260,
      visiblePosition: 0,
    },

    slidePanel: {
      directionRow: "row" as const,
      wrap: "wrap" as const,
      alignCenter: "center" as const,
      justifyCenter: "center" as const,

      hitOptionWidthRatio: 0.1,
      hitOptionHeightRatio: 0.05,
      hitCancelWidthRatio: 0.21,
      hitCancelHeightRatio: 0.055,

      lineupCardWidthRatio: 0.18,
      lineupCardMaxHeightRatio: 0.52,
      lineupCancelHeightRatio: 0.045,
      currentBatterFontSizeRatio: 0.012,
      currentBatterMarginTopRatio: 0.003,
      lineupRowBorderWidth: 1,
      lineupRowPaddingVerticalRatio: 0.01,
      lineupRowPaddingHorizontalRatio: 0.012,

      outCardWidthRatio: 0.22,
      outCardMaxHeightRatio: 0.68,
      outTypeButtonWidthRatio: 0.48,
      outTypeButtonMinHeightRatio: 0.052,
      outGridButtonWidthRatio: 0.3,
      outGridButtonHeightRatio: 0.047,
      outRunnerBaseWidthRatio: 1,
      outRunnerBaseHeightRatio: 0.047,
      outConfirmHeightRatio: 0.055,
      outCancelHeightRatio: 0.05,
      borderWidth: 1,
      typeButtonPaddingHorizontalRatio: 0.01,

      recentCardWidthRatio: 1,
      recentCardMaxHeightRatio: 0.6,
      recentScrollMaxHeightRatio: 0.52,
      recentCardOverflow: "hidden" as const,
      recentBorderBottomWidth: 1,
    },

    baseballDiamond: {
      viewBoxWidth: 500,
      viewBoxHeight: 500,
      svgWidth: "100%" as const,
      svgHeight: "100%" as const,
      transformYRatio: -0.07,

      strokeThin: 1,
      strokeMedium: 3,
      stripeOpacity: 0.45,
      innerGrassOpacity: 0.95,
      fillRule: "evenodd" as const,

      gradient: {
        id: "grassStripe",
        x1: "0",
        y1: "0",
        x2: "1",
        y2: "0",
        startOffset: "0",
        middleOffset: "0.5",
        endOffset: "1",
      },

      positions: {
        CF: { x: 0.5, y: 0.116 },
        LF: { x: 0.116, y: 0.24 },
        RF: { x: 0.884, y: 0.24 },
        SS: { x: 0.32, y: 0.49 },
        "2B": { x: 0.68, y: 0.49 },
        "3B": { x: 0.256, y: 0.68 },
        "1B": { x: 0.744, y: 0.68 },
        P: { x: 0.5, y: 0.68 },
        C: { x: 0.5, y: 0.89 },
      },

      runnerBases: {
        first: { x: 0.78, y: 0.604 },
        second: { x: 0.5, y: 0.294 },
        third: { x: 0.22, y: 0.604 },
      },

      runnerColorCycle: {
        modulo: 3,
        first: 1,
        second: 2,
      },

      shape: {
        outfield: {
          start: { x: 0, y: 0.23 },
          curve: { x: 0.5, y: -0.1 },
          end: { x: 1, y: 0.23 },
          rightBottom: { x: 0.72, y: 0.684 },
          leftBottom: { x: 0.28, y: 0.684 },
        },

        stripes: [
          {
            fill: "grassLight",
            d: [
              { type: "M", x: 0.084, y: 0.224 },
              { type: "Q", x1: 0.2, y1: 0.044, x: 0.34, y: 0 },
              { type: "L", x: 0.28, y: 0.684 },
              { type: "L", x: 0.15, y: 0.684 },
              { type: "Z" },
            ],
          },
          {
            fill: "grassDark",
            d: [
              { type: "M", x: 0.34, y: 0 },
              { type: "Q", x1: 0.43, y1: -0.036, x: 0.5, y: -0.036 },
              { type: "L", x: 0.5, y: 0.684 },
              { type: "L", x: 0.38, y: 0.684 },
              { type: "Z" },
            ],
          },
          {
            fill: "gradient",
            d: [
              { type: "M", x: 0.5, y: -0.036 },
              { type: "Q", x1: 0.6, y1: -0.036, x: 0.73, y: 0.016 },
              { type: "L", x: 0.63, y: 0.684 },
              { type: "L", x: 0.5, y: 0.684 },
              { type: "Z" },
            ],
          },
          {
            fill: "grassLight",
            d: [
              { type: "M", x: 0.73, y: 0.016 },
              { type: "Q", x1: 0.86, y1: 0.064, x: 0.916, y: 0.224 },
              { type: "L", x: 0.85, y: 0.684 },
              { type: "L", x: 0.72, y: 0.684 },
              { type: "Z" },
            ],
          },
        ],

        innerDiamond: [
          { x: 0.5, y: 0.32 },
          { x: 0.74, y: 0.6 },
          { x: 0.5, y: 0.86 },
          { x: 0.26, y: 0.6 },
        ],

        dirtOuter: [
          { x: 0.5, y: 0.26 },
          { x: 0.78, y: 0.6 },
          { x: 0.5, y: 0.91 },
          { x: 0.22, y: 0.6 },
        ],

        dirtInner: [
          { x: 0.5, y: 0.38 },
          { x: 0.67, y: 0.6 },
          { x: 0.5, y: 0.79 },
          { x: 0.33, y: 0.6 },
        ],

        circles: [
          { cx: 0.22, cy: 0.7, r: 0.096 },
          { cx: 0.78, cy: 0.7, r: 0.096 },
          { cx: 0.5, cy: 0.91, r: 0.124 },
          { cx: 0.5, cy: 0.636, r: 0.056 },
        ],

        lines: [
          { x1: 0.5, y1: 0.91, x2: 0, y2: 0.23 },
          { x1: 0.5, y1: 0.91, x2: 1, y2: 0.23 },
          { x1: 0.5, y1: 0.91, x2: 0.22, y2: 0.6 },
          { x1: 0.5, y1: 0.91, x2: 0.78, y2: 0.6 },
        ],

        bases: [
          [
            { x: 0.5, y: 0.26 },
            { x: 0.534, y: 0.294 },
            { x: 0.5, y: 0.328 },
            { x: 0.466, y: 0.294 },
          ],
          [
            { x: 0.78, y: 0.57 },
            { x: 0.814, y: 0.604 },
            { x: 0.78, y: 0.638 },
            { x: 0.746, y: 0.604 },
          ],
          [
            { x: 0.22, y: 0.57 },
            { x: 0.254, y: 0.604 },
            { x: 0.22, y: 0.638 },
            { x: 0.186, y: 0.604 },
          ],
          [
            { x: 0.5, y: 0.876 },
            { x: 0.536, y: 0.912 },
            { x: 0.5, y: 0.948 },
            { x: 0.464, y: 0.912 },
          ],
        ],
      },
    },

    baseRunnerMarker: {
      radiusRatio: 0.018,
      strokeWidthRatio: 0.003,
      textYOffsetRatio: 0.004,
      fontSizeRatio: 0.011,
      fontWeight: "900" as const,
      textAnchor: "middle" as const,
    },

    playerMarker: {
      radiusRatio: 0.034,
      textYOffsetRatio: 0.01,
      fontSizeRatio: 0.026,
      fontWeight: "900" as const,
      textAnchor: "middle" as const,
    },

    field: {
      fullscreenBreakpoint: 1700,
      fullscreenSidePanelRatio: 0.31,
      normalSidePanelRatio: 0.28,
      heightRatio: 0.68,
      overflowHidden: "hidden" as const,
    },
  },
};