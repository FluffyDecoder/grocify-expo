
import { UserProfileView } from '@clerk/expo/native-components';

export default function ProfileScreen() {
  return (
    <UserProfileView
      isDismissible={false}
      style={{ flex: 1 }}
    />
  );
}
