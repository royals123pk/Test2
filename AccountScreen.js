import React, { useState } from "react";
import { SafeAreaView, View, Text, ScrollView, Pressable, TextInput, Switch, Alert } from "react-native";

const Glass = ({ d, tint, children, style }) => (
  <View style={[{ borderRadius: 22, borderWidth: 1, padding: 16, marginBottom: 12,
    backgroundColor: tint ? tint + "1A" : d.panel, borderColor: tint ? tint + "55" : d.line }, style]}>{children}</View>
);
const Label = ({ d, children }) => <Text style={{ color: d.muted, fontSize: 12, fontWeight: "700", marginTop: 14, marginBottom: 8, marginLeft: 4 }}>{children}</Text>;
const Row = ({ d, title, detail, children }) => (
  <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 12, gap: 12 }}>
    <View style={{ flex: 1 }}>
      <Text style={{ color: d.text, fontWeight: "700" }}>{title}</Text>
      {!!detail && <Text style={{ color: d.muted, fontSize: 11, marginTop: 2 }}>{detail}</Text>}
    </View>
    {children}
  </View>
);

export default function AccountScreen({ d, mode, user, onToggleMode, onUpdate, onBack, onLogout }) {
  const [name, setName] = useState(user.name);
  const [saved, setSaved] = useState(false);
  const [notify, setNotify] = useState(true);
  const [lock, setLock] = useState(false);
  const dirty = name.trim().length >= 2 && name.trim() !== user.name;
  const isGuest = user.name === "Guest";

  const save = () => { onUpdate({ ...user, name: name.trim() }); setSaved(true); setTimeout(() => setSaved(false), 1500); };
  const confirmDelete = () => Alert.alert("Delete account?", "This removes your profile and all data on this device. This cannot be undone.",
    [{ text: "Cancel", style: "cancel" }, { text: "Delete account", style: "destructive", onPress: onLogout }]);
  const track = { false: d.line, true: d.accent };

  return <SafeAreaView style={{ flex: 1, backgroundColor: d.bg }}>
    <View style={{ flexDirection: "row", alignItems: "center", padding: 18, gap: 12 }}>
      <Pressable onPress={onBack} style={{ width: 40, height: 40, borderRadius: 15, borderWidth: 1, borderColor: d.line, backgroundColor: d.panel, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: d.text, fontSize: 18 }}>‹</Text>
      </Pressable>
      <Text style={{ color: d.text, fontSize: 22, fontWeight: "900", letterSpacing: -0.5 }}>Account</Text>
    </View>
    <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <Glass d={d} tint={d.cyan} style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: d.accent, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: d.onAccent, fontSize: 26, fontWeight: "900" }}>{user.name[0].toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: d.text, fontSize: 19, fontWeight: "900" }}>{user.name}</Text>
          <Text style={{ color: d.muted, fontSize: 12, marginTop: 3 }}>{user.email}</Text>
        </View>
      </Glass>

      <Label d={d}>Profile</Label>
      <Glass d={d}>
        <Text style={{ color: d.muted, fontSize: 11, marginBottom: 6 }}>Display name</Text>
        <View style={{ borderWidth: 1, borderColor: d.line, borderRadius: 14, paddingHorizontal: 14, backgroundColor: d.panel }}>
          <TextInput value={name} onChangeText={setName} editable={!isGuest} placeholder="Your name" placeholderTextColor={d.muted} style={{ color: d.text, paddingVertical: 12, fontSize: 15 }} />
        </View>
        <Pressable disabled={!dirty} onPress={save} style={{ marginTop: 12, height: 46, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: dirty ? d.accent : d.panel2 }}>
          <Text style={{ color: dirty ? d.onAccent : d.muted, fontWeight: "800" }}>{saved ? "Saved" : "Save changes"}</Text>
        </Pressable>
      </Glass>

      <Label d={d}>Preferences</Label>
      <Glass d={d}>
        <Row d={d} title="Midnight OLED theme" detail="Pure black. Turn off for pure white."><Switch value={mode === "dark"} onValueChange={onToggleMode} trackColor={track} /></Row>
        <Row d={d} title="Notifications" detail="Water, movement and bedtime reminders"><Switch value={notify} onValueChange={setNotify} trackColor={track} /></Row>
        <Row d={d} title="App lock" detail="Preview setting. Biometric lock is not connected yet."><Switch value={lock} onValueChange={setLock} trackColor={track} /></Row>
      </Glass>

      <Label d={d}>Your data</Label>
      <Glass d={d}>
        <Row d={d} title="Export my data" detail="Download a copy of your health data">
          <Pressable onPress={() => Alert.alert("Export", "Data export needs a backend. It is not connected in this demo.")}><Text style={{ color: d.text, fontWeight: "800" }}>Export</Text></Pressable>
        </Row>
        <Row d={d} title="Delete account" detail="Remove your profile and data">
          <Pressable onPress={confirmDelete}><Text style={{ color: d.pink, fontWeight: "800" }}>Delete</Text></Pressable>
        </Row>
      </Glass>

      <Pressable onPress={onLogout} style={{ marginTop: 6, height: 52, borderRadius: 16, borderWidth: 1, borderColor: d.line, backgroundColor: d.panel, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: d.text, fontWeight: "900" }}>Sign out</Text>
      </Pressable>
    </ScrollView>
  </SafeAreaView>;
}
