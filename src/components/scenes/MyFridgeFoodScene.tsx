import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const INGREDIENTS = [
  { name: "Eggs", emoji: "🥚", tickFrame: 102 },
  { name: "Bread", emoji: "🍞", tickFrame: 124 },
  { name: "Cheese", emoji: "🧀", tickFrame: 146 },
] as const;

const RECIPES = [
  {
    title: "🧀 Cheesy Egg Toast • 10 mins",
    meta: "3/3 ingredients matched • Ready fast",
    accent: "#F59E0B",
    delay: 204,
  },
  {
    title: "🍳 French Toast Bake • 15 mins",
    meta: "3/3 ingredients matched • Budget friendly",
    accent: "#00FF9D",
    delay: 222,
  },
] as const;

const FLOATING_FOODS = [
  { emoji: "🥚", top: 150, left: 45, phase: 0 },
  { emoji: "🧀", top: 260, right: 50, phase: 1.4 },
  { emoji: "🍞", top: 1100, left: 55, phase: 2.3 },
] as const;

export const MyFridgeFoodScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Pulse indicator active while "website finds a recipe" (frames 166..204)
  const isSearching = frame >= 166 && frame < 204;
  const searchPulse = isSearching
    ? 0.65 + 0.35 * Math.sin(((frame - 166) / fps) * Math.PI * 5)
    : 1;
  const searchProgress = interpolate(frame, [166, 202], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #241409 0%, #3D1F0D 68%, #2B1508 100%)",
      }}
    >
      {/* Soft Floating Ingredient Particles */}
      {FLOATING_FOODS.map((item, idx) => {
        const floatY = Math.sin((frame / fps) * 1.5 + item.phase) * 14;
        return (
          <div
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              top: item.top,
              left: "left" in item ? item.left : undefined,
              right: "right" in item ? item.right : undefined,
              fontSize: 54,
              opacity: 0.25,
              translate: `0px ${floatY}px`,
            }}
          >
            {item.emoji}
          </div>
        );
      })}

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 135 }}
      >
        {/* Top Site Badge */}
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(245, 158, 11, 0.18)",
            border: "2px solid #F59E0B",
            boxShadow: "0 0 28px rgba(245, 158, 11, 0.35)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#FCD34D",
            }}
          >
            #02 // MYFRIDGEFOOD
          </span>
        </div>

        <CyberBrowserWindow
          url="myfridgefood.com"
          tabLabel="PANTRY CHEF"
          typingStartFrame={6}
          typingEndFrame={36}
          accentColor="#F59E0B"
        >
          <div className="flex flex-col gap-5 p-8" style={{ height: 940 }}>
            {/* Pantry Question + Checklist */}
            <div
              className="flex flex-col gap-3 rounded-2xl p-6"
              style={{
                backgroundColor: "#170C05",
                border: "2px solid rgba(245, 158, 11, 0.4)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 800,
                    fontSize: 28,
                    color: "#FEF3C7",
                  }}
                >
                  Select Kitchen Ingredients
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#FBBF24",
                  }}
                >
                  {INGREDIENTS.filter((ing) => frame >= ing.tickFrame).length}/3 SELECTED
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                {INGREDIENTS.map((item) => {
                  const isChecked = frame >= item.tickFrame;
                  const local = Math.max(0, frame - item.tickFrame);
                  const tickPop = isChecked
                    ? spring({
                        frame: local,
                        fps,
                        config: { damping: 12, stiffness: 280, mass: 0.6 },
                      })
                    : 1;

                  return (
                    <div
                      key={item.name}
                      className="flex flex-col items-center justify-center gap-2 rounded-2xl px-4 py-4"
                      style={{
                        backgroundColor: isChecked
                          ? "rgba(245, 158, 11, 0.22)"
                          : "rgba(255, 255, 255, 0.04)",
                        border: `2px solid ${
                          isChecked ? "#F59E0B" : "rgba(255, 255, 255, 0.16)"
                        }`,
                        scale: isChecked
                          ? interpolate(tickPop, [0, 0.6, 1], [0.9, 1.08, 1])
                          : 1,
                      }}
                    >
                      <span style={{ fontSize: 38 }}>{item.emoji}</span>
                      <span
                        style={{
                          fontFamily: BODY_FONT,
                          fontWeight: 800,
                          fontSize: 22,
                          color: "#FFFFFF",
                        }}
                      >
                        {isChecked ? `☑️ ${item.name}` : `⬜ ${item.name}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FINDING RECIPES Pulse Bar */}
            <div
              className="flex flex-col gap-2 rounded-2xl px-6 py-4"
              style={{
                backgroundColor: "rgba(245, 158, 11, 0.14)",
                border: "1.5px solid rgba(245, 158, 11, 0.45)",
                opacity: frame >= 156 ? searchPulse : 0.45,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 20,
                    color: frame >= 204 ? "#00FF9D" : "#FCD34D",
                  }}
                >
                  {frame >= 204
                    ? "✅ 2 INSTANT RECIPES UNLOCKED"
                    : "⚡ FINDING RECIPES..."}
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#FDE68A",
                  }}
                >
                  {Math.round(searchProgress)}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-black/50">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${searchProgress}%`,
                    backgroundColor: frame >= 204 ? "#00FF9D" : "#F59E0B",
                  }}
                />
              </div>
            </div>

            {/* Matching Recipe Cards */}
            <div className="flex flex-1 flex-col gap-4 pt-1">
              {RECIPES.map((recipe) => {
                const local = Math.max(0, frame - recipe.delay);
                const pop = spring({
                  frame: local,
                  fps,
                  config: { damping: 13, stiffness: 230, mass: 0.72 },
                });

                return (
                  <div
                    key={recipe.title}
                    className="flex flex-col gap-2 rounded-2xl px-6 py-5"
                    style={{
                      backgroundColor: "rgba(25, 13, 6, 0.96)",
                      border: `2.5px solid ${recipe.accent}`,
                      boxShadow: `0 0 28px ${recipe.accent}2A`,
                      scale: interpolate(pop, [0, 1], [0.82, 1]),
                      opacity: interpolate(local, [0, 4], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 900,
                        fontSize: 32,
                        color: "#FFFFFF",
                      }}
                    >
                      {recipe.title}
                    </span>
                    <span
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 700,
                        fontSize: 21,
                        color: recipe.accent,
                      }}
                    >
                      {recipe.meta}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};

