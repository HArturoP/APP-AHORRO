import { useState } from "react";
import { Image, View, ActivityIndicator, ImageSourcePropType } from "react-native";

interface Props {
  source: ImageSourcePropType;
  size: number;
}

export default function LazyImage({ source, size }: Props) {
  const [loading, setLoading] = useState(true);

  return (
    <View style={{ width: size, height: size, justifyContent: "center", alignItems: "center" }}>
      {loading && <ActivityIndicator size="small" />}
      <Image
        source={source}
        style={{ width: size, height: size, borderRadius: 10 }}
        onLoadEnd={() => setLoading(false)}
      />
    </View>
  );
}
