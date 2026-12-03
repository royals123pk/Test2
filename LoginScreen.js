import React, { useEffect, useRef, useState } from "react";
import { View, Text, TextInput, Pressable, Animated, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from "react-native";

// Flat translucent colour orbs that slowly morph (scale + opacity). No gradients.
function Orb({ color, size, top, left, ms }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: ms, useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: ms, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View pointerEvents="none" style={{
    position: "absolute", top, left, width: size, height: size, borderRadius: size / 2,
    backgroundColor: color + "26", borderWidth: 1, borderColor: color + "55",
    opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }),
    transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1.3] }) }],
  }} />;
}

function Field({ d, label, right, ...p }) {
  const [focus, setFocus] = useState(false);
  return <View style={{ marginBottom: 12 }}>
    <Text style={{ color: focus ? d.text : d.muted, fontSize: 11, fontWeight: "700", marginBottom: 6, marginLeft: 4 }}>{label}</Text>
    <View style={{ flexDirection: "row", alignItems: "center", borderWidth: 1, borderRadius: 16, paddingHorizontal: 14,
      backgroundColor: focus ? d.panel2 : d.panel, borderColor: focus ? d.text : d.line }}>
      <TextInput {...p} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        placeholderTextColor={d.muted} style={{ flex: 1, color: d.text, paddingVertical: 14, fontSize: 15 }} />
      {right}
    </View>
  </View>;
}

export default function LoginScreen({ d, mode, onToggleMode, onLogin }) {
  const [signup, setSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const enter = useRef(new Animated.Value(0)).current;
  const shake = useRef(new Animated.Value(0)).current;
  const press = useRef(new Animated.Value(1)).current;
  const swap = useRef(new Animated.Value(1)).current;

  useEffect(() => { Animated.spring(enter, { toValue: 1, friction: 7, useNativeDriver: true }).start(); }, []);

  const strength = [pw.length >= 8, /[A-Z]/.test(pw), /\d/.test(pw), /[^A-Za-z0-9]/.test(pw)].filter(Boolean).length;
  const strengthColor = [d.muted, d.pink, d.orange, d.cyan, d.green][strength];

  const fail = (m) => {
    setErr(m);
    shake.setValue(0);
    Animated.sequence([10, -10, 7, -7, 0].map(x => Animated.timing(shake, { toValue: x, duration: 55, useNativeDriver: true }))).start();
  };
  const flip = () => {
    Animated.timing(swap, { toValue: 0, duration: 120, useNativeDriver: true }).start(() => {
      setSignup(s => !s); setErr("");
      Animated.timing(swap, { toValue: 1, duration: 220, useNativeDriver: true }).start();
    });
  };
  const submit = () => {
    const e = email.trim();
    if (signup && name.trim().length < 2) return fail("Enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(e)) return fail("Enter a valid email address.");
    if (pw.length < 8) return fail("Use a password with at least 8 characters.");
    setErr(""); setBusy(true);
    // Demo only: replace with your real auth provider. The password is never stored.
    setTimeout(() => onLogin({ name: signup ? name.trim() : e.split("@")[0], email: e }), 900);
  };
  const guest = () => onLogin({ name: "Guest", email: "guest@pulsesync.app" });

  return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: d.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <Orb color={d.cyan} size={220} top={-60} left={-70} ms={4200} />
    <Orb color={d.pink} size={170} top={120} left={230} ms={5200} />
    <Orb color={d.green} size={120} top={330} left={-40} ms={6100} />
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 22 }} keyboardShouldPersistTaps="handled">
      <Pressable onPress={onToggleMode} style={{ position: "absolute", top: 54, right: 22, width: 40, height: 40, borderRadius: 15, borderWidth: 1,
        borderColor: d.line, backgroundColor: d.panel, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontSize: 17, color: d.text }}>{mode === "dark" ? "☀" : "☾"}</Text>
      </Pressable>
      <Animated.View style={{ opacity: enter, transform: [{ translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }, { translateX: shake }] }}>
        <Text style={{ color: d.text, fontSize: 38, fontWeight: "900", letterSpacing: -1.5 }}>PulseSync</Text>
        <Text style={{ color: d.muted, marginTop: 6, marginBottom: 26 }}>{signup ? "Create your account to start your routine." : "Welcome back. Sign in to continue."}</Text>
        <View style={{ borderRadius: 26, borderWidth: 1, borderColor: d.line, backgroundColor: d.panel, padding: 18 }}>
          <Animated.View style={{ opacity: swap }}>
            {signup && <Field d={d} label="Name" value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" />}
            <Field d={d} label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" autoCapitalize="none" keyboardType="email-address" autoCorrect={false} />
            <Field d={d} label="Password" value={pw} onChangeText={setPw} placeholder="At least 8 characters" secureTextEntry={!show} autoCapitalize="none"
              onSubmitEditing={submit} returnKeyType="go"
              right={<Pressable onPress={() => setShow(!show)} hitSlop={10}><Text style={{ color: d.muted, fontWeight: "700", fontSize: 12 }}>{show ? "Hide" : "Show"}</Text></Pressable>} />
            {signup && pw.length > 0 && <View style={{ flexDirection: "row", gap: 6, marginBottom: 4 }}>
              {[1, 2, 3, 4].map(i => <View key={i} style={{ flex: 1, height: 4, borderRadius: 4, backgroundColor: i <= strength ? strengthColor : d.panel2 }} />)}
            </View>}
          </Animated.View>
          {!!err && <Text style={{ color: d.pink, fontSize: 12, marginTop: 8 }}>{err}</Text>}
          <Animated.View style={{ transform: [{ scale: press }] }}>
            <Pressable disabled={busy} onPress={submit}
              onPressIn={() => Animated.spring(press, { toValue: 0.96, useNativeDriver: true }).start()}
              onPressOut={() => Animated.spring(press, { toValue: 1, useNativeDriver: true }).start()}
              style={{ marginTop: 16, height: 52, borderRadius: 16, backgroundColor: d.accent, alignItems: "center", justifyContent: "center" }}>
              {busy ? <ActivityIndicator color={d.onAccent} /> : <Text style={{ color: d.onAccent, fontWeight: "900", fontSize: 15 }}>{signup ? "Create account" : "Sign in"}</Text>}
            </Pressable>
          </Animated.View>
        </View>
        <Pressable onPress={flip} style={{ marginTop: 18, alignItems: "center" }}>
          <Text style={{ color: d.muted }}>{signup ? "Already have an account? " : "New to PulseSync? "}<Text style={{ color: d.text, fontWeight: "800" }}>{signup ? "Sign in" : "Create account"}</Text></Text>
        </Pressable>
        <Pressable onPress={guest} style={{ marginTop: 12, alignItems: "center" }}><Text style={{ color: d.muted, fontWeight: "700" }}>Continue as guest</Text></Pressable>
        <Text style={{ color: d.muted, fontSize: 10, textAlign: "center", marginTop: 22 }}>Demo sign-in on this device only. Connect a real auth provider before release.</Text>
      </Animated.View>
    </ScrollView>
  </KeyboardAvoidingView>;
}
