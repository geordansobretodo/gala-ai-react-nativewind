import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AppHeader } from "../components/AppHeader";
import { PageContainer } from "../components/PageContainer";
import { plannerApi, profileApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";
import { PlannerOptions, TravelPreferences } from "../types";

const DEMO_FALLBACK_OPTIONS: Required<PlannerOptions> = {
  provinces: [
    "Metro Manila",
    "Aklan (Boracay)",
    "Benguet (Baguio)",
    "Cebu",
    "Palawan",
    "Surigao del Norte (Siargao)",
    "Bohol",
    "Batangas",
    "Ilocos Norte",
    "La Union",
  ],
  places: [
    "Tourist Attraction",
    "Beach & Resort",
    "Hotel & Staycation",
    "Restaurant & Cafe",
    "Park & Nature",
    "Museum & Heritage",
    "Shopping & Nightlife",
  ],
  counts: ["Solo", "Couple", "Family", "Friends"],
  genders: ["Male", "Female", "Non-binary"],
  themes: [
    "Adventure & Outdoor",
    "Beach & Island Hopping",
    "Culture & Heritage",
    "Food & Culinary",
    "Nature & Eco-Tourism",
    "Relaxation & Wellness",
    "Photography & Scenic",
    "Shopping & Nightlife",
    "Family-Friendly Fun",
    "Staycation & Luxury",
  ],
  paces: [
    "Relaxed (1-2 spots/day)",
    "Balanced (3-4 spots/day)",
    "Packed (5+ spots/day)",
  ],
  budget_ranges: [
    "Budget (Under PHP 5,000)",
    "Mid-Range (PHP 5,000 - 15,000)",
    "Comfort (PHP 15,000 - 30,000)",
    "Luxury (PHP 30,000+)",
  ],
};

function getThemeIcon(theme: string): keyof typeof Ionicons.glyphMap {
  const lower = theme.toLowerCase();
  if (lower.includes("adventure")) return "compass-outline";
  if (lower.includes("beach") || lower.includes("island")) return "sunny-outline";
  if (lower.includes("culture") || lower.includes("heritage")) return "business-outline";
  if (lower.includes("food") || lower.includes("culinary")) return "restaurant-outline";
  if (lower.includes("nature") || lower.includes("eco")) return "leaf-outline";
  if (lower.includes("relax") || lower.includes("wellness")) return "heart-outline";
  if (lower.includes("photo") || lower.includes("scenic")) return "camera-outline";
  if (lower.includes("shopping") || lower.includes("nightlife")) return "wine-outline";
  if (lower.includes("family")) return "people-outline";
  if (lower.includes("staycation") || lower.includes("luxury")) return "bed-outline";
  return "sparkles-outline";
}

function toggleItem(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export const PreferencesOnboardingScreen: React.FC<{ route?: any }> = ({
  route,
}) => {
  const navigation = useNavigation<any>();
  const { user, setUser, isDemoMode } = useAuth();
  const mode: "onboarding" | "edit" =
    route?.params?.mode === "edit" ? "edit" : "onboarding";

  const [step, setStep] = useState(1);
  const [optionsLoading, setOptionsLoading] = useState(true);
  const [optionsError, setOptionsError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [provinces, setProvinces] = useState<string[]>([]);
  const [placeTypes, setPlaceTypes] = useState<string[]>([]);
  const [themes, setThemes] = useState<string[]>([]);
  const [companions, setCompanions] = useState<string[]>([]);
  const [paces, setPaces] = useState<string[]>([]);
  const [budgetRanges, setBudgetRanges] = useState<string[]>([]);

  const existing = user?.travel_preferences;
  const [selectedProvinces, setSelectedProvinces] = useState<string[]>(
    existing?.preferred_provinces ?? []
  );
  const [selectedPlaceTypes, setSelectedPlaceTypes] = useState<string[]>(
    existing?.preferred_place_types ?? []
  );
  const [selectedThemes, setSelectedThemes] = useState<string[]>(
    existing?.preferred_themes ?? []
  );
  const [selectedCompanion, setSelectedCompanion] = useState<string>(
    existing?.preferred_companion ?? ""
  );
  const [selectedPace, setSelectedPace] = useState<string>(
    existing?.travel_pace ?? ""
  );
  const [selectedBudgetRange, setSelectedBudgetRange] = useState<string>(
    existing?.budget_range ?? ""
  );
  const [notes, setNotes] = useState<string>(existing?.notes ?? "");

  useEffect(() => {
    let mounted = true;
    plannerApi
      .getOptions()
      .then((opts) => {
        if (!mounted) return;
        setProvinces(opts.provinces ?? []);
        setPlaceTypes(opts.places ?? []);
        setCompanions(opts.counts ?? []);
        setThemes(opts.themes ?? DEMO_FALLBACK_OPTIONS.themes);
        setPaces(opts.paces ?? DEMO_FALLBACK_OPTIONS.paces);
        setBudgetRanges(
          opts.budget_ranges ?? DEMO_FALLBACK_OPTIONS.budget_ranges
        );
      })
      .catch(() => {
        if (!mounted) return;
        if (isDemoMode) {
          setProvinces(DEMO_FALLBACK_OPTIONS.provinces);
          setPlaceTypes(DEMO_FALLBACK_OPTIONS.places);
          setCompanions(DEMO_FALLBACK_OPTIONS.counts);
          setThemes(DEMO_FALLBACK_OPTIONS.themes);
          setPaces(DEMO_FALLBACK_OPTIONS.paces);
          setBudgetRanges(DEMO_FALLBACK_OPTIONS.budget_ranges);
        } else {
          setOptionsError(
            "Could not load travel preference options from the server."
          );
        }
      })
      .finally(() => {
        if (mounted) setOptionsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [isDemoMode]);

  const finishNavigation = () => {
    if (mode === "edit" && navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
    }
  };

  const handleBack = () => {
    setError(null);
    if (step > 1) {
      setStep((current) => current - 1);
    } else if (mode === "edit" && navigation.canGoBack()) {
      navigation.goBack();
    } else {
      finishNavigation();
    }
  };

  const handleNext = () => {
    setError(null);
    if (step === 1 && selectedProvinces.length === 0) {
      setError("Select at least one destination you want to visit.");
      return;
    }
    if (step === 2 && selectedThemes.length === 0) {
      setError("Select at least one travel theme to personalize your trips.");
      return;
    }
    setStep((current) => Math.min(4, current + 1));
  };

  const handleSave = async () => {
    setError(null);
    if (selectedProvinces.length === 0) {
      setError("Select at least one preferred destination.");
      setStep(1);
      return;
    }
    if (selectedThemes.length === 0) {
      setError("Select at least one travel theme.");
      setStep(2);
      return;
    }

    const payload: TravelPreferences = {
      preferred_provinces: selectedProvinces,
      preferred_place_types: selectedPlaceTypes,
      preferred_themes: selectedThemes,
      preferred_companion: selectedCompanion || null,
      travel_pace: selectedPace || null,
      budget_range: selectedBudgetRange || null,
      notes: notes.trim() || null,
    };

    if (isDemoMode) {
      setUser((prev) =>
        prev
          ? {
              ...prev,
              travel_preferences: payload,
              preferences_completed_at: new Date().toISOString(),
              needs_preferences_onboarding: false,
            }
          : prev
      );
      finishNavigation();
      return;
    }

    setSaving(true);
    try {
      const { user: updatedUser } = await profileApi.updatePreferences(payload);
      setUser(updatedUser);
      finishNavigation();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Could not save your preferences. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSkip = async () => {
    setError(null);
    if (isDemoMode) {
      setUser((prev) =>
        prev
          ? {
              ...prev,
              preferences_completed_at: new Date().toISOString(),
              needs_preferences_onboarding: false,
            }
          : prev
      );
      finishNavigation();
      return;
    }

    setSkipping(true);
    try {
      const updatedUser = await profileApi.skipPreferences();
      setUser(updatedUser);
      finishNavigation();
    } catch {
      finishNavigation();
    } finally {
      setSkipping(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <AppHeader
        onPressBack={mode === "edit" || step > 1 ? handleBack : undefined}
      />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1 px-4 py-5"
          showsVerticalScrollIndicator={false}
        >
          <PageContainer maxWidth={760}>
            {/* Intro & Progress Header */}
            <View className="mb-4 rounded-2xl bg-white p-5 shadow-sm">
              <View className="flex-row items-center justify-between gap-2">
                <View className="flex-1">
                  <Text className="text-xs font-bold uppercase tracking-wider text-primary">
                    {mode === "edit"
                      ? "Travel Preferences"
                      : "Welcome to GALA.ai"}
                  </Text>
                  <Text className="mt-0.5 text-lg font-bold text-ink">
                    {mode === "edit"
                      ? "Update Your Trip Profile"
                      : `Personalize Your Trips${user?.username ? `, ${user.username}` : ""}`}
                  </Text>
                </View>

                {mode === "onboarding" && (
                  <TouchableOpacity
                    disabled={skipping || saving}
                    onPress={handleSkip}
                    className="rounded-full bg-slate-100 px-3.5 py-1.5"
                  >
                    <Text className="text-xs font-semibold text-slate-600">
                      {skipping ? "Skipping..." : "Skip for now"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              <View className="mt-4 flex-row items-center justify-between">
                <Text className="text-xs font-medium text-slate-500">
                  Step {step} of 4
                </Text>
                <Text className="text-xs font-semibold text-primary">
                  {Math.round((step / 4) * 100)}%
                </Text>
              </View>
              <View className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <View
                  style={{ width: `${(step / 4) * 100}%` }}
                  className="h-full rounded-full bg-primary"
                />
              </View>
            </View>

            {(error || optionsError) && (
              <View className="mb-4 rounded-xl bg-red-100 px-4 py-3">
                <Text className="text-center text-xs font-medium text-red-700">
                  {error || optionsError}
                </Text>
              </View>
            )}

            {optionsLoading ? (
              <View className="items-center justify-center rounded-2xl bg-white p-10 shadow-sm">
                <ActivityIndicator size="large" color="#13357B" />
                <Text className="mt-3 text-sm text-slate-500">
                  Loading travel preferences...
                </Text>
              </View>
            ) : (
              <View className="mb-8 rounded-2xl bg-white p-5 shadow-sm">
                {/* Step 1: Preferred Places */}
                {step === 1 && (
                  <View>
                    <View className="mb-1 flex-row items-center justify-between">
                      <Text className="text-xl font-bold text-ink">
                        Where do you want to explore?
                      </Text>
                      <View className="rounded-full bg-auth-surface px-2.5 py-1">
                        <Text className="text-xs font-bold text-primary">
                          {selectedProvinces.length} selected
                        </Text>
                      </View>
                    </View>
                    <Text className="mb-4 text-xs leading-5 text-slate-500">
                      Pick one or more Philippine destinations you are most
                      interested in for future itineraries.
                    </Text>

                    <View className="flex-row flex-wrap gap-2">
                      {provinces.map((prov) => {
                        const active = selectedProvinces.includes(prov);
                        return (
                          <TouchableOpacity
                            key={prov}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: active }}
                            onPress={() =>
                              setSelectedProvinces((prev) =>
                                toggleItem(prev, prov)
                              )
                            }
                            className={`flex-row items-center gap-1.5 rounded-xl border px-3.5 py-2.5 ${
                              active
                                ? "border-primary bg-primary"
                                : "border-slate-200 bg-surface"
                            }`}
                          >
                            <Ionicons
                              name={
                                active
                                  ? "checkmark-circle"
                                  : "location-outline"
                              }
                              size={15}
                              color={active ? "#FFFFFF" : "#64748B"}
                            />
                            <Text
                              className={`text-xs font-semibold ${
                                active ? "text-white" : "text-ink"
                              }`}
                            >
                              {prov}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                )}

                {/* Step 2: Themes & Place Types */}
                {step === 2 && (
                  <View>
                    <View className="mb-1 flex-row items-center justify-between">
                      <Text className="text-xl font-bold text-ink">
                        What themes & places fit your vibe?
                      </Text>
                      <View className="rounded-full bg-auth-surface px-2.5 py-1">
                        <Text className="text-xs font-bold text-primary">
                          {selectedThemes.length} themes
                        </Text>
                      </View>
                    </View>
                    <Text className="mb-4 text-xs leading-5 text-slate-500">
                      Choose the travel themes you enjoy most so we can tailor
                      recommendations and daily schedules.
                    </Text>

                    <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Travel Themes (Required)
                    </Text>
                    <View className="mb-5 flex-row flex-wrap gap-2">
                      {themes.map((theme) => {
                        const active = selectedThemes.includes(theme);
                        return (
                          <TouchableOpacity
                            key={theme}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: active }}
                            onPress={() =>
                              setSelectedThemes((prev) =>
                                toggleItem(prev, theme)
                              )
                            }
                            className={`flex-row items-center gap-1.5 rounded-xl border px-3.5 py-2.5 ${
                              active
                                ? "border-primary bg-primary"
                                : "border-slate-200 bg-surface"
                            }`}
                          >
                            <Ionicons
                              name={getThemeIcon(theme)}
                              size={15}
                              color={active ? "#FFFFFF" : "#13357B"}
                            />
                            <Text
                              className={`text-xs font-semibold ${
                                active ? "text-white" : "text-ink"
                              }`}
                            >
                              {theme}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>

                    <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Preferred Place Types (Optional)
                    </Text>
                    <View className="flex-row flex-wrap gap-2">
                      {placeTypes.map((type) => {
                        const active = selectedPlaceTypes.includes(type);
                        return (
                          <TouchableOpacity
                            key={type}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: active }}
                            onPress={() =>
                              setSelectedPlaceTypes((prev) =>
                                toggleItem(prev, type)
                              )
                            }
                            className={`flex-row items-center gap-1.5 rounded-xl border px-3.5 py-2 ${
                              active
                                ? "border-primary bg-auth-surface"
                                : "border-slate-200 bg-white"
                            }`}
                          >
                            <Ionicons
                              name={
                                active ? "checkbox" : "square-outline"
                              }
                              size={15}
                              color={active ? "#13357B" : "#94A3B8"}
                            />
                            <Text
                              className={`text-xs font-semibold ${
                                active ? "text-primary" : "text-ink"
                              }`}
                            >
                              {type}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                )}

                {/* Step 3: Travel Style, Pace & Budget */}
                {step === 3 && (
                  <View>
                    <Text className="mb-1 text-xl font-bold text-ink">
                      How do you usually travel?
                    </Text>
                    <Text className="mb-4 text-xs leading-5 text-slate-500">
                      These defaults pre-fill your Trip Planner and guide AI
                      recommendations.
                    </Text>

                    <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Usual Travel Group
                    </Text>
                    <View className="mb-5 flex-row flex-wrap gap-2">
                      {companions.map((comp) => {
                        const active = selectedCompanion === comp;
                        return (
                          <TouchableOpacity
                            key={comp}
                            onPress={() =>
                              setSelectedCompanion(active ? "" : comp)
                            }
                            className={`rounded-xl border px-4 py-2.5 ${
                              active
                                ? "border-primary bg-primary"
                                : "border-slate-200 bg-surface"
                            }`}
                          >
                            <Text
                              className={`text-xs font-semibold ${
                                active ? "text-white" : "text-ink"
                              }`}
                            >
                              {comp}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>

                    <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Preferred Itinerary Pace
                    </Text>
                    <View className="mb-5 gap-2">
                      {paces.map((pace) => {
                        const active = selectedPace === pace;
                        return (
                          <TouchableOpacity
                            key={pace}
                            onPress={() =>
                              setSelectedPace(active ? "" : pace)
                            }
                            className={`flex-row items-center justify-between rounded-xl border px-4 py-3 ${
                              active
                                ? "border-primary bg-auth-surface"
                                : "border-slate-200 bg-white"
                            }`}
                          >
                            <Text
                              className={`text-sm font-semibold ${
                                active ? "text-primary" : "text-ink"
                              }`}
                            >
                              {pace}
                            </Text>
                            <Ionicons
                              name={
                                active
                                  ? "checkmark-circle"
                                  : "ellipse-outline"
                              }
                              size={20}
                              color={active ? "#13357B" : "#94A3B8"}
                            />
                          </TouchableOpacity>
                        );
                      })}
                    </View>

                    <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Typical Trip Budget
                    </Text>
                    <View className="gap-2">
                      {budgetRanges.map((range) => {
                        const active = selectedBudgetRange === range;
                        return (
                          <TouchableOpacity
                            key={range}
                            onPress={() =>
                              setSelectedBudgetRange(active ? "" : range)
                            }
                            className={`flex-row items-center justify-between rounded-xl border px-4 py-3 ${
                              active
                                ? "border-primary bg-auth-surface"
                                : "border-slate-200 bg-white"
                            }`}
                          >
                            <Text
                              className={`text-sm font-semibold ${
                                active ? "text-primary" : "text-ink"
                              }`}
                            >
                              {range}
                            </Text>
                            <Ionicons
                              name={
                                active
                                  ? "checkmark-circle"
                                  : "ellipse-outline"
                              }
                              size={20}
                              color={active ? "#13357B" : "#94A3B8"}
                            />
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                )}

                {/* Step 4: Notes & Review */}
                {step === 4 && (
                  <View>
                    <Text className="mb-1 text-xl font-bold text-ink">
                      Special Interests & Review
                    </Text>
                    <Text className="mb-4 text-xs leading-5 text-slate-500">
                      Share anything else that helps plan your ideal trip, then
                      confirm your preferences.
                    </Text>

                    <Text className="mb-1.5 text-xs font-semibold text-slate-700">
                      Travel Notes (Optional)
                    </Text>
                    <TextInput
                      value={notes}
                      onChangeText={setNotes}
                      multiline
                      numberOfLines={3}
                      maxLength={500}
                      textAlignVertical="top"
                      placeholder="e.g., local coffee shops, sunrise viewpoints, halal dining, kid-friendly stops"
                      className="mb-5 min-h-[88px] rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm text-ink"
                    />

                    <View className="rounded-xl bg-auth-surface p-4">
                      <Text className="mb-3 text-xs font-bold uppercase tracking-wider text-primary">
                        Your Travel Profile Summary
                      </Text>

                      <SummaryRow
                        label="Preferred Places"
                        value={selectedProvinces.join(", ")}
                      />
                      <SummaryRow
                        label="Travel Themes"
                        value={selectedThemes.join(", ")}
                      />
                      {selectedPlaceTypes.length > 0 && (
                        <SummaryRow
                          label="Place Categories"
                          value={selectedPlaceTypes.join(", ")}
                        />
                      )}
                      {!!selectedCompanion && (
                        <SummaryRow
                          label="Usual Group"
                          value={selectedCompanion}
                        />
                      )}
                      {!!selectedPace && (
                        <SummaryRow label="Pace" value={selectedPace} />
                      )}
                      {!!selectedBudgetRange && (
                        <SummaryRow
                          label="Budget Range"
                          value={selectedBudgetRange}
                        />
                      )}
                    </View>
                  </View>
                )}

                {/* Navigation Buttons */}
                <View className="mt-6 flex-row gap-3">
                  {step > 1 ? (
                    <TouchableOpacity
                      disabled={saving}
                      onPress={handleBack}
                      className="flex-1 items-center rounded-xl border border-slate-300 py-3.5"
                    >
                      <Text className="text-sm font-semibold text-slate-700">
                        Back
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    mode === "edit" && (
                      <TouchableOpacity
                        disabled={saving}
                        onPress={() => navigation.goBack()}
                        className="flex-1 items-center rounded-xl border border-slate-300 py-3.5"
                      >
                        <Text className="text-sm font-semibold text-slate-700">
                          Cancel
                        </Text>
                      </TouchableOpacity>
                    )
                  )}

                  {step < 4 ? (
                    <TouchableOpacity
                      onPress={handleNext}
                      className="flex-1 items-center rounded-xl bg-primary py-3.5"
                    >
                      <Text className="text-sm font-bold text-white">Next</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      disabled={saving}
                      onPress={handleSave}
                      className="flex-1 items-center rounded-xl bg-primary py-3.5"
                    >
                      {saving ? (
                        <ActivityIndicator color="#FFFFFF" />
                      ) : (
                        <Text className="text-sm font-bold text-white">
                          {mode === "edit"
                            ? "Save Preferences"
                            : "Save & Start Exploring"}
                        </Text>
                      )}
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}
          </PageContainer>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const SummaryRow: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <View className="mb-2 border-b border-blue-100 pb-2 last:mb-0 last:border-b-0 last:pb-0">
    <Text className="text-[11px] font-bold text-slate-500">{label}</Text>
    <Text className="mt-0.5 text-xs font-semibold text-ink">{value}</Text>
  </View>
);
