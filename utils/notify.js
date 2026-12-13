import { Alert, Platform } from "react-native";

// Alert.alert does nothing in a web browser, so use the browser's alert there.
export function notify(title, message) {
  if (Platform.OS === "web") {
    window.alert(message ? `${title}\n\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
}
