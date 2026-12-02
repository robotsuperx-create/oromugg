import { useEffect, useState, type ReactNode } from "react";
import { Platform, StyleSheet, Switch, TextInput, View } from "react-native";
import { ChevronRight, type LucideIcon } from "./icons";
import { Tap } from "./motion";
import { KIT, LANGS, useI18n } from "./i18n";
import { alpha, useT } from "./theme";
import { Btn, Glow, Sheet, T } from "./ui";

const initials = (name: string) => name.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?";

/** Who is signed in, with a button to change the display name. */
export function ProfileCard({ name, sub, onEdit }: { name: string; sub: string; onEdit: () => void }) {
  const t = useT();
  const { tx } = useI18n();
  return (
    <View style={[st.profile, { backgroundColor: t.surface, borderColor: t.line, borderRadius: t.radius }]}>
      <Glow pad={0} style={st.avatar}><T v="h2" color="#fff">{initials(name)}</T></Glow>
      <View style={{ flex: 1, gap: 2 }}>
        <T v="h2">{name}</T>
        <T v="small">{sub}</T>
      </View>
      <Tap onPress={onEdit} accessibilityRole="button" accessibilityLabel={tx(KIT.edit)} style={[st.edit, { backgroundColor: alpha(t.accent, t.dark ? 0.16 : 0.1) }]}>
        <T v="h3" color={t.link ?? t.accent} style={{ fontSize: 14 }}>{tx(KIT.edit)}</T>
      </Tap>
    </View>
  );
}

/** A titled block of rows. */
export function Group({ title, children, footer }: { title?: string; children: ReactNode; footer?: string }) {
  const t = useT();
  return (
    <View style={{ gap: 8 }}>
      {title && <T v="label" style={{ paddingHorizontal: 4 }}>{title}</T>}
      <View style={{ backgroundColor: t.surface, borderRadius: t.radius, borderWidth: StyleSheet.hairlineWidth, borderColor: t.line, overflow: "hidden" }}>{children}</View>
      {footer && <T v="small" style={{ paddingHorizontal: 4 }}>{footer}</T>}
    </View>
  );
}

function RowShell({ icon: Icon, tint, children, last }: { icon?: LucideIcon; tint?: string; children: ReactNode; last?: boolean }) {
  const t = useT();
  return (
    <View style={[st.row, !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: t.line }]}>
      {Icon && <View style={[st.rowIcon, { backgroundColor: alpha(tint ?? t.accent, t.dark ? 0.2 : 0.12) }]}><Icon size={17} color={tint ?? t.link ?? t.accent} strokeWidth={2.2} /></View>}
      {children}
    </View>
  );
}

/** A tappable row with an optional value and a chevron. */
export function Row({ icon, label, value, sub, onPress, danger, last, tint }: {
  icon?: LucideIcon; label: string; value?: string; sub?: string; onPress?: () => void; danger?: boolean; last?: boolean; tint?: string;
}) {
  const t = useT();
  const { flip } = useI18n();
  const inner = (
    <RowShell icon={icon} tint={danger ? t.bad : tint} last={last}>
      <View style={{ flex: 1, gap: 1 }}>
        <T v="body" color={danger ? t.bad : t.ink} style={{ fontFamily: t.bodyBold, fontSize: 15 }}>{label}</T>
        {sub && <T v="small" style={{ fontSize: 12.5 }}>{sub}</T>}
      </View>
      {value && <T v="small" style={{ maxWidth: 150 }} numberOfLines={1}>{value}</T>}
      {onPress && !danger && <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={t.muted} /></View>}
    </RowShell>
  );
  return onPress ? <Tap onPress={onPress} haptics="select" scaleTo={0.99} accessibilityRole="button" accessibilityLabel={value ? `${label}, ${value}` : label}>{inner}</Tap> : inner;
}

/** A row with an on/off switch. */
export function ToggleRow({ icon, label, sub, value, onChange, last }: { icon?: LucideIcon; label: string; sub?: string; value: boolean; onChange: (v: boolean) => void; last?: boolean }) {
  const t = useT();
  return (
    <RowShell icon={icon} last={last}>
      <View style={{ flex: 1, gap: 1 }}>
        <T v="body" style={{ fontFamily: t.bodyBold, fontSize: 15 }}>{label}</T>
        {sub && <T v="small" style={{ fontSize: 12.5 }}>{sub}</T>}
      </View>
      {/* react-native-web lays the switch thumb out left-to-right only; keep the control LTR so it does not break in Arabic and Darija */}
      <View style={{ direction: "ltr" }}>
        <Switch value={value} onValueChange={onChange} accessibilityLabel={label}
          trackColor={{ false: t.surface2, true: t.accent }} thumbColor="#ffffff" ios_backgroundColor={t.surface2}
          {...(Platform.OS === "web" ? ({ activeThumbColor: "#ffffff" } as object) : {}) /* react-native-web paints the "on" thumb teal unless told otherwise */} />
      </View>
    </RowShell>
  );
}

/** Bottom sheet with one text field and a save button. */
export function TextSheet({ open, onClose, title, label, initial, onSave, placeholder, keyboardType }: {
  open: boolean; onClose: () => void; title: string; label: string; initial: string; onSave: (v: string) => void; placeholder?: string; keyboardType?: "default" | "numeric" | "email-address";
}) {
  const t = useT();
  const { tx, rtl } = useI18n();
  const [v, setV] = useState(initial);
  useEffect(() => { if (open) setV(initial); }, [open, initial]);
  return (
    <Sheet open={open} onClose={onClose} title={title}>
      <View style={{ padding: 20, gap: 12 }}>
        <T v="label">{label}</T>
        <TextInput value={v} onChangeText={setV} autoFocus placeholder={placeholder} placeholderTextColor={t.muted} keyboardType={keyboardType} accessibilityLabel={label}
          style={{ fontFamily: rtl ? "IBMPlexSansArabic_400Regular" : t.body, textAlign: rtl ? "right" : "left", fontSize: 17, color: t.ink, backgroundColor: t.surface, borderWidth: 1.5, borderColor: t.line, borderRadius: 14, paddingHorizontal: 14, minHeight: 52 }} />
        <Btn title={tx(KIT.save)} disabled={!v.trim()} onPress={() => { onSave(v.trim()); onClose(); }} />
      </View>
    </Sheet>
  );
}

/** Language picker row + sheet: English, Français, العربية, الدارجة. Put it in every app's settings. */
export function LanguageRow({ icon, last }: { icon?: LucideIcon; last?: boolean }) {
  const { lang, setLang, tx } = useI18n();
  const [open, setOpen] = useState(false);
  const cur = LANGS.find((l) => l.key === lang) ?? LANGS[0];
  return (
    <>
      <Row icon={icon} label={tx(KIT.language)} value={cur.native} onPress={() => setOpen(true)} last={last} />
      <Sheet open={open} onClose={() => setOpen(false)} title={tx(KIT.language)}>
        <View style={{ padding: 12, gap: 4 }}>
          {LANGS.map((l, i) => (
            <Row key={l.key} label={l.native} value={l.key === lang ? "✓" : undefined} last={i === LANGS.length - 1} onPress={() => { setLang(l.key); setOpen(false); }} />
          ))}
        </View>
      </Sheet>
    </>
  );
}

const st = StyleSheet.create({
  profile: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderWidth: StyleSheet.hairlineWidth },
  avatar: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  edit: { paddingHorizontal: 14, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 14, minHeight: 56, paddingVertical: 10 },
  rowIcon: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center" },
});
