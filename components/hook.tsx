

import { Platform, Alert } from "react-native";
import { useNavigation } from "expo-router";
import { usePreventRemove } from "@react-navigation/native";

export const useUnsavedChangesWarning = ({
  hasUnsavedChanges,
}: {
  hasUnsavedChanges: boolean;
}) => {
  const navigation = useNavigation();

  usePreventRemove(hasUnsavedChanges, ({ data }) => {
    if (Platform.OS === "web") {
      const shoulDiscardChanges = confirm(
        "You have unsaved changes. Discard them and leave the page?",
      );

      if (shoulDiscardChanges) {
        navigation.dispatch(data.action);
      }
      return;
    } else {
      Alert.alert(
        "Discard changes?",
        "You have unsaved changes. Discard them and leave the screen?",
        [
          { text: "Cancel", style: "cancel", onPress: () => {} },
          {
            text: "Discard",
            style: "destructive",
            onPress: () => navigation.dispatch(data.action),
          },
        ],
      );
    }
  });
};
