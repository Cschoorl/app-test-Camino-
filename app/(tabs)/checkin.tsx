import { ScreenStub } from '../../src/components/ScreenStub';

export default function CheckInScreen() {
  return (
    <ScreenStub
      title="Check in"
      note="De check-in zelf staat nog niet als los scherm in Figma; de weerkeuze gebeurt nu op het dashboard. Dit tabblad wacht op dat design."
      links={[{ label: 'Naar het weerbericht', href: '/weerbericht' }]}
    />
  );
}
