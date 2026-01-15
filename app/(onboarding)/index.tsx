import { useRef, useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { object, string } from "yup";

// Libs
import userOps from "@/lib/settings";

// New notifications hook
import { useNotifications } from "@/hooks/useNotifications";

// Components
import ProgressBar from "@/components/onboarding/ProgressBar";
import ContinueButton from "@/components/onboarding/ContinueButton";
import WelcomeStep from "@/components/onboarding/WelcomeStep";
import MeetStep from "@/components/onboarding/MeetStep";
import FormStep from "@/components/onboarding/FormStep";
import HowItWorksStep from "@/components/onboarding/HowItWorksStep";
import NotificationsStep from "@/components/onboarding/NotificationsStep";

import {
  HOW_IT_WORKS_STEPS,
  TOTAL_STEPS,
} from "@/components/onboarding/constants";

const loginSchema = object({
  name: string().required("Name is required"),
  email: string().email("Invalid email address").required("Email is required"),
});

type FormData = {
  name: string;
  email: string;
};

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({ name: "", email: "" });
  const formikRef = useRef<any>(null);

  const { requestNotificationPermissions } = useNotifications();

  const updateUserSettings = async (data: FormData) => {
    try {
      await userOps.createUserSettings(data);
      router.replace("/(tabs)");
    } catch (err) {
      console.log("Error submitting form", err);
    }
  };

  const nextStep = async () => {
    if (step === 3) {
      formikRef.current?.handleSubmit();
      return;
    }

    if (step === TOTAL_STEPS) {
      const res = await requestNotificationPermissions();
      console.log("Notification permission result:", res);

      updateUserSettings(formData);
      return;
    }

    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const handleFormSubmit = (values: FormData) => {
    setFormData(values);
    setStep((prev) => prev + 1);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-white">
        <ProgressBar step={step} totalSteps={TOTAL_STEPS} onBack={prevStep} />

        {step === 1 && <WelcomeStep />}
        {step === 2 && <MeetStep />}
        {step === 3 && (
          <FormStep
            formikRef={formikRef}
            initialValues={{ name: formData.name, email: formData.email }}
            onSubmit={handleFormSubmit}
            validationSchema={loginSchema}
          />
        )}
        {step === 4 && (
          <HowItWorksStep name={formData.name} items={HOW_IT_WORKS_STEPS} />
        )}
        {step === 5 && <NotificationsStep name={formData.name} />}

        <ContinueButton
          text={step === TOTAL_STEPS ? "Let's Go!" : "Continue"}
          onPress={nextStep}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
