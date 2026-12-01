import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { AppHeader } from "../components/AppHeader";
import { PageContainer } from "../components/PageContainer";

type LegalTab = "privacy" | "terms";

interface LegalScreenProps {
  route?: {
    params?: {
      initialTab?: LegalTab;
    };
  };
}

export const LegalScreen: React.FC<LegalScreenProps> = ({ route }) => {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<LegalTab>(
    route?.params?.initialTab ?? "privacy"
  );

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <AppHeader
        onPressBack={() =>
          navigation.canGoBack()
            ? navigation.goBack()
            : navigation.navigate("MainTabs")
        }
      />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          alignItems: "center",
          paddingHorizontal: 16,
          paddingVertical: 20,
        }}
      >
        <PageContainer>
          <View className="mb-4 flex-row rounded-2xl bg-slate-100 p-1">
            <TouchableOpacity
              onPress={() => setActiveTab("privacy")}
              className={`flex-1 items-center rounded-xl py-3 ${
                activeTab === "privacy" ? "bg-primary" : "bg-transparent"
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  activeTab === "privacy" ? "text-white" : "text-slate-600"
                }`}
              >
                Privacy Policy
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab("terms")}
              className={`flex-1 items-center rounded-xl py-3 ${
                activeTab === "terms" ? "bg-primary" : "bg-transparent"
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  activeTab === "terms" ? "text-white" : "text-slate-600"
                }`}
              >
                Terms of Service
              </Text>
            </TouchableOpacity>
          </View>

          <View className="rounded-2xl bg-white p-5 shadow-sm">
            <Text className="text-xl font-bold text-ink">
              {activeTab === "privacy" ? "Privacy Policy" : "Terms of Service"}
            </Text>
            <Text className="mt-1 text-xs text-slate-500">
              Effective December 1, 2026 · GALA.ai
            </Text>

            {activeTab === "privacy" ? (
              <View className="mt-5 gap-5">
                <LegalSection title="1. Information We Collect">
                  <LegalParagraph>
                    We collect the account information you provide, including
                    your name, email address, mobile number, gender, birth date,
                    and profile photo. For Google Sign-In, we receive your
                    verified email address and display name. We also process trip
                    inputs such as destination, dates, group size, place
                    category, and budget, plus places you choose to save.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="2. How We Use Information">
                  <LegalParagraph>
                    We use information to create and secure your account,
                    authenticate sessions, personalize your profile, generate
                    itineraries and recommendations, provide saved calendar
                    places, improve reliability, prevent fraud or abuse, and
                    communicate important service notices. We do not sell your
                    personal information.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="3. Google Sign-In and Device Access">
                  <LegalParagraph>
                    If you choose Google Sign-In, GALA.ai requests basic Google
                    identity information for sign-in, including your verified
                    email address and display name. The app sends Google's
                    sign-in ID token to our API, which validates it with Google.
                    We do not retain that ID token or request access to your
                    Google Drive, contacts, Gmail, or other Google data. You
                    control sign-in through your Google account and can revoke
                    GALA.ai's access in your Google Account settings.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="4. Google User Data Use">
                  <LegalParagraph>
                    Google user data is used only to authenticate you, create
                    or access your GALA.ai account, display your account
                    identity, and protect the service from abuse. We do not
                    sell Google user data, use it for advertising, or use it to
                    train or improve generalized AI or machine-learning models.
                    We do not disclose it except to service providers needed to
                    operate sign-in and the app, when you direct us to, or when
                    required by law. Service providers may process it only to
                    provide those services and must protect it.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="5. Storage and Security">
                  <LegalParagraph>
                    Authentication tokens are stored in secure device storage
                    on supported mobile platforms and in browser local storage
                    on the web. Account and trip data are handled by the GALA.ai
                    API. We use reasonable administrative and technical
                    safeguards, but no internet or storage system is completely
                    secure.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="6. Sharing and Service Providers">
                  <LegalParagraph>
                    We share information only to provide the service, comply
                    with law, protect users or the service, or with your
                    consent. This may include authentication providers and
                    infrastructure or API providers that process data on our
                    behalf. We do not permit providers to use personal
                    information for unrelated purposes.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="7. Retention and Your Choices">
                  <LegalParagraph>
                    We retain information while your account is active or as
                    needed for legitimate operational, legal, security, or
                    dispute-resolution purposes. You can edit supported profile
                    fields, change your password, remove saved places, log out,
                    and revoke device permissions. You may request account
                    access or deletion through GALA.ai's official support
                    channel.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="8. Cookies and Similar Technologies">
                  <LegalParagraph>
                    GALA.ai does not intentionally use advertising cookies.
                    Authentication state may use browser local storage or secure
                    device storage. We will describe and obtain consent for any
                    optional analytics or advertising technology added later.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="9. Children and Regional Rights">
                  <LegalParagraph>
                    The service is not directed to children under 13. Where
                    applicable, you may have rights to access, correct,
                    delete, restrict, or object to the processing of your
                    personal information, or to withdraw consent. Submit
                    requests through GALA.ai's official support channel.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="10. Policy Updates">
                  <LegalParagraph>
                    We may update this policy to reflect service or legal
                    changes. Material changes will be identified with a revised
                    effective date and, when appropriate, additional notice.
                    Continued use after the effective date means you accept the
                    updated policy.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="11. Contact">
                  <LegalParagraph>
                    GALA.ai is operated by George Daniel D. Sobretodo in the
                    Philippines. For privacy questions or requests to access,
                    correct, or delete your account data, email
                    bc.georgedaniel.sobretodo@cvsu.edu.ph.
                  </LegalParagraph>
                </LegalSection>
              </View>
            ) : (
              <View className="mt-5 gap-5">
                <LegalSection title="1. Acceptance and Eligibility">
                  <LegalParagraph>
                    By creating an account or using GALA.ai, you agree to these
                    terms and the Privacy Policy. You must provide accurate
                    account information and be legally able to use the service
                    in your jurisdiction.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="2. Account Responsibilities">
                  <LegalParagraph>
                    You are responsible for your account credentials, activity,
                    and device security. Do not share your password or permit
                    unauthorized use. Notify GALA.ai through its official
                    support channel if you believe your account is compromised.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="3. Acceptable Use">
                  <LegalParagraph>
                    You agree not to misuse the service, access it unlawfully,
                    bypass security, interfere with other users, upload malware
                    or unlawful content, scrape or resell the service, or use
                    automated systems in violation of applicable restrictions.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="4. Trip Recommendations">
                  <LegalParagraph>
                    Itineraries, hotel options, prices, availability, ratings,
                    operating hours, and recommendations are informational and
                    may be inaccurate or change without notice. Verify all
                    details with providers and confirm safety, travel,
                    accessibility, and entry requirements before departure.
                    Opening a map or booking link is subject to that provider's
                    own terms.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="5. User Content">
                  <LegalParagraph>
                    You retain ownership of content you submit. You grant
                    GALA.ai permission to host and process that content solely
                    to operate, improve, secure, and provide the service. Do
                    not submit content you do not have the right to use.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="6. Offline and Demo Features">
                  <LegalParagraph>
                    Offline or demo features may use sample data and may not
                    create data on the server. Demo Mode is for demonstration
                    purposes and must not be treated as a real booking or
                    reservation.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="7. Suspension and Termination">
                  <LegalParagraph>
                    We may suspend or terminate access for violations, security
                    risks, unlawful use, or required legal reasons. You may stop
                    using the service at any time and may request account
                    deletion through the official support channel.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="8. Disclaimers and Limitation of Liability">
                  <LegalParagraph>
                    The service is provided "as is" and "as available" to the
                    extent permitted by law. GALA.ai is not responsible for
                    third-party services, inaccurate travel information,
                    interruptions, loss of data, or damages arising from your
                    use of the service. To the extent allowed by law, liability
                    is limited to the amount you paid for the service, if any.
                  </LegalParagraph>
                </LegalSection>

                <LegalSection title="9. Changes and Governing Terms">
                  <LegalParagraph>
                    We may update these terms and may offer a new effective
                    date. Continued use after the effective date constitutes
                    acceptance of the revised terms. These terms are governed
                    by the laws of the Philippines, subject to mandatory
                    consumer protections in your place of residence.
                  </LegalParagraph>
                </LegalSection>
                <LegalSection title="10. Contact">
                  <LegalParagraph>
                    GALA.ai is operated by George Daniel D. Sobretodo in the
                    Philippines. Contact
                    bc.georgedaniel.sobretodo@cvsu.edu.ph for questions about
                    these terms.
                  </LegalParagraph>
                </LegalSection>
              </View>
            )}
          </View>
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
};

const LegalSection: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <View>
    <Text className="mb-1.5 text-sm font-bold text-ink">{title}</Text>
    {children}
  </View>
);

const LegalParagraph: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Text className="text-sm leading-5 text-slate-600">{children}</Text>
);
