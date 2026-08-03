import { ScreenStub } from '../src/components/ScreenStub';

export default function OnboardingScreen() {
  return (
    <ScreenStub
      title="Onboarding"
      figmaNode="81:553"
      links={[
        { label: 'Door naar de app', href: '/(tabs)/dashboard' },
        { label: 'Bekijk de disclaimer', href: '/disclaimer' },
      ]}
    />
  );
}
