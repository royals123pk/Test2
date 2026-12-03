import React, { useMemo, useState } from "react";
import LoginScreen from "./LoginScreen";
import AccountScreen from "./AccountScreen";
import {
  SafeAreaView, View, Text, ScrollView, Pressable, TextInput,
  StatusBar, Switch, StyleSheet, Platform
} from "react-native";

const palette = {
  dark: { bg:"#000000", panel:"rgba(255,255,255,0.06)", panel2:"rgba(255,255,255,0.11)", text:"#FFFFFF", muted:"#8E8E93", line:"rgba(255,255,255,0.14)", accent:"#FFFFFF", onAccent:"#000000", cyan:"#5AC8FA", pink:"#FF6BB5", green:"#4ADE80", orange:"#FFA94D" },
  light:{ bg:"#FFFFFF", panel:"rgba(0,0,0,0.04)", panel2:"rgba(0,0,0,0.08)", text:"#000000", muted:"#6B6B70", line:"rgba(0,0,0,0.12)", accent:"#000000", onAccent:"#FFFFFF", cyan:"#0A84C6", pink:"#D6338A", green:"#16A34A", orange:"#D97706" }
};
const tabs = [{id:"Home",icon:"⌂"},{id:"Fitness",icon:"✦"},{id:"Nutrition",icon:"◉"},{id:"Health",icon:"♡"},{id:"AI Coach",icon:"✧"}];
const shared = StyleSheet.create({
  card:{borderRadius:22,borderWidth:1,padding:16,marginBottom:12},
  metricValue:{fontSize:20,fontWeight:"900",marginTop:9},
  small:{fontSize:12}
});
const Card = ({children, style, dark, tint}) => <View style={[shared.card,{backgroundColor:tint?tint+"1A":dark.panel,borderColor:tint?tint+"55":dark.line},style]}>{children}</View>;
const Section = ({title, action, onAction, dark}) => <View style={styles.sectionHead}><Text style={[styles.sectionTitle,{color:dark.text}]}>{title}</Text>{action ? <Text onPress={onAction} style={{color:dark.accent,fontWeight:"700"}}>{action}</Text>:null}</View>;
const Pill = ({label,active,onPress,dark}) => <Pressable onPress={onPress} style={[styles.pill,{backgroundColor:active?dark.accent:dark.panel2,borderColor:active?dark.accent:dark.line}]}><Text style={{color:active?dark.onAccent:dark.muted,fontWeight:"700",fontSize:12}}>{label}</Text></Pressable>;
const Metric = ({icon,label,value,sub,color,dark}) => <Card dark={dark} tint={color||dark.cyan} style={{flex:1,minWidth:"46%"}}><Text style={{fontSize:19}}>{icon}</Text><Text style={[shared.metricValue,{color:dark.text}]}>{value}</Text><Text style={[shared.small,{color:dark.muted}]}>{label}</Text><Text style={{color:color||dark.cyan,fontSize:11,marginTop:5}}>{sub}</Text></Card>;
function Progress({value,color,dark}) { return <View style={{height:8,backgroundColor:dark.panel2,borderRadius:10,overflow:"hidden"}}><View style={{height:8,width:`${Math.min(100,value)}%`,backgroundColor:color||dark.accent,borderRadius:10}}/></View>; }

export default function App() {
  const [mode,setMode]=useState("dark");
  const [user,setUser]=useState(null);
  const [showAccount,setShowAccount]=useState(false);
  const d=palette[mode];
  const [tab,setTab]=useState("Home");
  const [water,setWater]=useState(4);
  const [steps,setSteps]=useState(6240);
  const [workoutDone,setWorkoutDone]=useState(false);
  const [meal,setMeal]=useState("Balanced");
  const [periodLogged,setPeriodLogged]=useState(false);
  const [sleep,setSleep]=useState("7h 20m");
  const [chat,setChat]=useState("");
  const [messages,setMessages]=useState([{from:"ai",text:"Hi! I'm Pulse AI. Tell me your wellness goal and I'll help you plan a healthy day."}]);
  const [alarmOn,setAlarmOn]=useState(true);
  const [musicOn,setMusicOn]=useState(false);
  const [reminders,setReminders]=useState(true);
  const [selectedDay,setSelectedDay]=useState("Today");
  const waterPct=Math.min(100,water/8*100);
  const styles=useMemo(()=>makeStyles(d),[d]);

  const sendChat=()=>{ if(!chat.trim())return; const q=chat.trim(); setMessages(m=>[...m,{from:"user",text:q},{from:"ai",text:"A good starting point: keep your next step realistic. I can suggest a balanced meal, a beginner-friendly workout, or a hydration and sleep routine. For medical concerns, please check with a qualified clinician."}]); setChat(""); };
  const header=(subtitle)=> <View style={styles.topHeader}><View><Text style={styles.brand}>Pulse<Text style={{color:d.accent}}>Sync</Text></Text><Text style={styles.muted}>{subtitle}</Text></View><View style={{flexDirection:"row",gap:8}}><Pressable onPress={()=>setMode(mode==="dark"?"light":"dark")} style={styles.modeBtn}><Text style={{fontSize:17,color:d.text}}>{mode==="dark"?"☀":"☾"}</Text></Pressable><Pressable onPress={()=>setShowAccount(true)} style={styles.modeBtn}><Text style={{color:d.text,fontWeight:"900"}}>{(user?.name||"P")[0].toUpperCase()}</Text></Pressable></View></View>;
  const home=()=> <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    {header("YOUR DAILY WELLNESS")}
    <Card dark={d} style={styles.hero}>
      <Text style={styles.eyebrow}>TUESDAY · DAILY OVERVIEW</Text>
      <Text style={[styles.heroTitle,{color:d.text}]}>Find your rhythm.</Text>
      <Text style={[styles.muted,{marginTop:5}]}>Small healthy choices add up. You're building momentum.</Text>
      <View style={styles.heroRow}><View><Text style={styles.heroNumber}>72<Text style={{fontSize:16,color:d.muted}}>/100</Text></Text><Text style={styles.muted}>Wellness score · demo</Text></View><View style={styles.ring}><Text style={{fontSize:22}}>✦</Text><Text style={{fontSize:10,color:d.muted}}>TODAY</Text></View></View>
    </Card>
    <Section title="Your daily snapshot" action="See analytics" onAction={()=>setTab("Health")} dark={d}/>
    <View style={styles.grid}>
      <Metric dark={d} icon="👟" label="Steps" value={steps.toLocaleString()} sub="Goal · 8,000" color={d.cyan}/>
      <Metric dark={d} icon="💧" label="Water" value={`${water}/8 glasses`} sub={`${Math.round(waterPct)}% of daily goal`} color={d.cyan}/>
      <Metric dark={d} icon="🌙" label="Sleep" value={sleep} sub="Target · 8 hours" color={d.accent}/>
      <Metric dark={d} icon="🔥" label="Active energy" value="286 kcal" sub="Move a little more" color={d.orange}/>
    </View>
    <Section title="Hydration check-in" dark={d}/>
    <Card dark={d}>
      <View style={styles.rowBetween}><View><Text style={styles.cardTitle}>💧 Water intake</Text><Text style={styles.muted}>Keep your energy flowing</Text></View><Text style={[styles.bigValue,{color:d.cyan}]}>{water}/8</Text></View>
      <Progress value={waterPct} color={d.cyan} dark={d}/>
      <View style={[styles.rowBetween,{marginTop:14}]}><Text style={styles.smallMuted}>Daily goal · 8 glasses</Text><Pressable style={[styles.addBtn,{backgroundColor:d.accent}]} onPress={()=>setWater(v=>Math.min(12,v+1))}><Text style={{color:d.onAccent,fontWeight:"800"}}>＋ Add glass</Text></Pressable></View>
    </Card>
    <Section title="Today's routine" dark={d}/>
    <Card dark={d}>
      <Routine icon="🏋️" title="Full body starter" detail="20 min · Beginner workout" done={workoutDone} onPress={()=>setWorkoutDone(!workoutDone)} dark={d}/>
      <Routine icon="🥗" title="Balanced lunch" detail="Protein + fibre + colourful vegetables" done={false} dark={d}/>
      <Routine icon="🌙" title="Wind-down reminder" detail="Start relaxing at 10:00 PM" done={false} dark={d}/>
    </Card>
    <Section title="Quick access" dark={d}/>
    <View style={styles.quickGrid}>{[["⏰","Clock & alarms"],["🎵","Music"],["🥑","Meal planner"],["📈","Analytics"]].map(([i,t])=><Pressable key={t} onPress={()=>setTab(t==="Meal planner"?"Nutrition":t==="Analytics"?"Health":"Health")} style={[styles.quick,{backgroundColor:d.panel,borderColor:d.line}]}><Text style={{fontSize:22}}>{i}</Text><Text style={[styles.small,{color:d.text,fontWeight:"700"}]}>{t}</Text></Pressable>)}</View>
  </ScrollView>;

  const fitness=()=> <ScrollView contentContainerStyle={styles.content}>{header("MOVE WITH PURPOSE")}
    <Text style={[styles.pageTitle,{color:d.text}]}>Fitness</Text><Text style={styles.muted}>Build strength at your own pace.</Text>
    <Card dark={d} style={{marginTop:18}}><Text style={styles.eyebrow}>WEEKLY ACTIVITY · DEMO</Text><Text style={[styles.heroTitle,{color:d.text}]}>3 of 5 active days</Text><Progress value={60} color={d.green} dark={d}/><View style={styles.chartBars}>{[35,62,48,85,55,25,12].map((v,i)=><View key={i} style={styles.barCol}><View style={[styles.bar,{height:v,backgroundColor:i===3?d.accent:d.panel2}]}/><Text style={styles.tiny}>{["M","T","W","T","F","S","S"][i]}</Text></View>)}</View></Card>
    <Section title="Recommended for you" dark={d}/>
    <Card dark={d}><Text style={styles.cardTitle}>⚡ Full body starter</Text><Text style={styles.muted}>20 minutes · Beginner · No equipment</Text><View style={styles.tags}><Pill label="Warm-up 3m" dark={d}/><Pill label="Strength 12m" dark={d}/><Pill label="Cool-down 5m" dark={d}/></View><Pressable onPress={()=>setWorkoutDone(!workoutDone)} style={[styles.primaryBtn,{backgroundColor:d.accent}]}><Text style={styles.btnText}>{workoutDone?"✓ Workout completed":"Start workout"}</Text></Pressable></Card>
    <Section title="Activity goals" dark={d}/><View style={styles.grid}><Metric dark={d} icon="👟" label="Steps" value={steps.toLocaleString()} sub="8,000 goal"/><Metric dark={d} icon="🔥" label="Move calories" value="286 kcal" sub="Daily activity"/></View>
    <Pressable onPress={()=>setSteps(s=>s+500)} style={[styles.secondaryBtn,{borderColor:d.line}]}><Text style={{color:d.text,fontWeight:"700"}}>＋ Add 500 demo steps</Text></Pressable>
  </ScrollView>;

  const nutrition=()=> <ScrollView contentContainerStyle={styles.content}>{header("EAT WELL, FEEL WELL")}
    <Text style={[styles.pageTitle,{color:d.text}]}>Nutrition</Text><Text style={styles.muted}>A flexible plan, made for real life.</Text>
    <Card dark={d} style={{marginTop:18}}><Text style={styles.eyebrow}>DAILY NUTRITION · SAMPLE DATA</Text><Text style={[styles.heroTitle,{color:d.text}]}>1,240 <Text style={{fontSize:15,color:d.muted}}> / 2,000 kcal</Text></Text><Progress value={62} color={d.pink} dark={d}/><View style={styles.macroRow}><Macro label="Protein" value="68g" pct={55} color={d.accent} dark={d}/><Macro label="Carbs" value="142g" pct={70} color={d.cyan} dark={d}/><Macro label="Fat" value="42g" pct={48} color={d.orange} dark={d}/></View></Card>
    <Section title="Today's meals" dark={d}/>
    { [["☀️","Breakfast","Oats, banana & yoghurt","340 kcal"],["🥙","Lunch","Paneer bowl, rice & salad","480 kcal"],["🍎","Snack","Apple & almonds","180 kcal"],["🥘","Dinner","Dal, roti & vegetables","420 kcal"]].map((m,i)=><Card key={m[1]} dark={d} style={styles.meal}><Text style={{fontSize:25}}>{m[0]}</Text><View style={{flex:1}}><Text style={[styles.cardTitle,{fontSize:14}]}>{m[1]}</Text><Text style={styles.muted}>{m[2]}</Text></View><Text style={{color:d.accent,fontWeight:"800",fontSize:12}}>{m[3]}</Text></Card>)}
    <Section title="AI meal preference" dark={d}/><View style={styles.tags}>{["Balanced","High protein","Vegetarian","Plant-based"].map(x=><Pill key={x} label={x} active={meal===x} onPress={()=>setMeal(x)} dark={d}/>)}</View>
    <Card dark={d}><Text style={styles.cardTitle}>✧ Pulse AI meal idea</Text><Text style={styles.muted}>Your selected preference: {meal}. Try a colourful plate with a protein source, whole grains and vegetables. Portions should match your needs and activity.</Text></Card>
  </ScrollView>;

  const health=()=> <ScrollView contentContainerStyle={styles.content}>{header("YOUR WELLNESS, IN ONE VIEW")}
    <Text style={[styles.pageTitle,{color:d.text}]}>Health & daily tools</Text><Text style={styles.muted}>Track patterns and build gentle routines.</Text>
    <Section title="Sleep" dark={d}/><Card dark={d}><View style={styles.rowBetween}><Text style={styles.cardTitle}>🌙 Sleep duration</Text><Text style={{color:d.accent,fontWeight:"800"}}>{sleep}</Text></View><Text style={styles.muted}>Aim for a consistent sleep schedule. Actual sleep tracking requires a supported device integration.</Text><View style={styles.tags}>{["6h 45m","7h 20m","8h 00m"].map(x=><Pill key={x} label={x} active={sleep===x} onPress={()=>setSleep(x)} dark={d}/>)}</View></Card>
    <Section title="Women's health" dark={d}/><Card dark={d}><Text style={styles.cardTitle}>🌸 Cycle tracker</Text><Text style={styles.muted}>Log your period to begin a private cycle calendar. Predictions are estimates, not medical advice.</Text><Pressable onPress={()=>setPeriodLogged(!periodLogged)} style={[styles.secondaryBtn,{borderColor:d.line}]}><Text style={{color:d.text,fontWeight:"700"}}>{periodLogged?"✓ Period logged (demo)":"＋ Log period start"}</Text></Pressable><Text style={styles.tiny}>Cycle data is sensitive. A production app should encrypt it and let you delete it anytime.</Text></Card>
    <Section title="Clock & reminders" dark={d}/>
    <Card dark={d}><ToolRow icon="⏰" title="Daily alarm" detail="Wake-up routine" value={alarmOn} onChange={setAlarmOn} dark={d}/><ToolRow icon="🔔" title="Wellness reminders" detail="Water, movement and bedtime" value={reminders} onChange={setReminders} dark={d}/><ToolRow icon="🎵" title="Music sync" detail="Pair music with workout or wind-down" value={musicOn} onChange={setMusicOn} dark={d}/></Card>
    <Section title="Your weekly trends" dark={d}/><Card dark={d}><Text style={styles.cardTitle}>Wellness overview</Text><Text style={styles.muted}>Illustrative trend data · connect health sources for real analytics</Text><View style={styles.chartBars}>{[40,58,52,72,65,82,76].map((v,i)=><View key={i} style={styles.barCol}><View style={[styles.bar,{height:v,backgroundColor:d.cyan}]}/><Text style={styles.tiny}>{["M","T","W","T","F","S","S"][i]}</Text></View>)}</View></Card>
  </ScrollView>;

  const ai=()=> <View style={{flex:1}}>{header("YOUR PERSONAL WELLNESS COMPANION")}<View style={{paddingHorizontal:18,flex:1}}><Text style={[styles.pageTitle,{color:d.text}]}>Pulse AI ✧</Text><Text style={styles.muted}>Ideas and guidance shaped around your goals.</Text><ScrollView style={{flex:1,marginTop:16}} contentContainerStyle={{gap:12,paddingBottom:18}}>{messages.map((m,i)=><View key={i} style={[styles.bubble,{alignSelf:m.from==="user"?"flex-end":"flex-start",backgroundColor:m.from==="user"?d.accent:d.panel,borderColor:d.line}]}><Text style={{color:m.from==="user"?d.onAccent:d.text,lineHeight:21}}>{m.text}</Text></View>)}<View style={styles.promptRow}>{["Plan my meals","Beginner workout","Improve my sleep"].map(x=><Pill key={x} label={x} dark={d} onPress={()=>{setChat(x);}}/>)}</View></ScrollView><View style={[styles.chatInput,{backgroundColor:d.panel,borderColor:d.line}]}><TextInput value={chat} onChangeText={setChat} placeholder="Ask Pulse AI..." placeholderTextColor={d.muted} style={{flex:1,color:d.text,paddingVertical:10}}/><Pressable onPress={sendChat} style={[styles.sendBtn,{backgroundColor:d.accent}]}><Text style={{color:d.onAccent,fontWeight:"800"}}>↑</Text></Pressable></View><Text style={[styles.tiny,{marginVertical:10}]}>AI suggestions are general wellness information, not a diagnosis or substitute for professional care.</Text></View></View>;

  const toggleMode=()=>setMode(mode==="dark"?"light":"dark");
  if(!user) return <LoginScreen d={d} mode={mode} onToggleMode={toggleMode} onLogin={setUser}/>;
  if(showAccount) return <AccountScreen d={d} mode={mode} user={user} onToggleMode={toggleMode} onUpdate={setUser} onBack={()=>setShowAccount(false)} onLogout={()=>{setShowAccount(false);setUser(null);}}/>;
  const screen=tab==="Home"?home:tab==="Fitness"?fitness:tab==="Nutrition"?nutrition:tab==="Health"?health:ai;
  return <SafeAreaView style={{flex:1,backgroundColor:d.bg}}><StatusBar barStyle={mode==="dark"?"light-content":"dark-content"} backgroundColor={d.bg}/><View style={{flex:1}}>{screen()}</View><View style={[styles.tabBar,{backgroundColor:d.panel,borderColor:d.line}]}>{tabs.map(t=><Pressable key={t.id} onPress={()=>setTab(t.id)} style={styles.tab}><Text style={{fontSize:19,color:tab===t.id?d.accent:d.muted}}>{t.icon}</Text><Text style={{fontSize:10,fontWeight:"700",color:tab===t.id?d.accent:d.muted}}>{t.id}</Text></Pressable>)}</View></SafeAreaView>;
}

function Routine({icon,title,detail,done,onPress,dark}){return <Pressable onPress={onPress} style={rowStyle}><Text style={{fontSize:22}}>{icon}</Text><View style={{flex:1}}><Text style={{color:dark.text,fontWeight:"700"}}>{title}</Text><Text style={{color:dark.muted,fontSize:11,marginTop:3}}>{detail}</Text></View><Text style={{color:done?dark.green:dark.muted,fontWeight:"800"}}>{done?"✓":"○"}</Text></Pressable>}
function Macro({label,value,pct,color,dark}){return <View style={{flex:1,gap:6}}><Text style={{color:dark.muted,fontSize:10}}>{label}</Text><Text style={{color:dark.text,fontWeight:"800"}}>{value}</Text><Progress value={pct} color={color} dark={dark}/></View>}
function ToolRow({icon,title,detail,value,onChange,dark}){return <View style={rowStyle}><Text style={{fontSize:21}}>{icon}</Text><View style={{flex:1}}><Text style={{color:dark.text,fontWeight:"700"}}>{title}</Text><Text style={{color:dark.muted,fontSize:11}}>{detail}</Text></View><Switch value={value} onValueChange={onChange} trackColor={{false:dark.line,true:dark.accent}}/></View>}
const rowStyle={flexDirection:"row",alignItems:"center",gap:12,paddingVertical:13,borderBottomWidth:StyleSheet.hairlineWidth,borderBottomColor:"#80808040"};
function makeStyles(d){return StyleSheet.create({
 content:{paddingHorizontal:18,paddingTop:12,paddingBottom:30},topHeader:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:18},brand:{fontSize:25,fontWeight:"900",letterSpacing:-1,color:d.text},muted:{color:d.muted,fontSize:12,lineHeight:18},modeBtn:{width:40,height:40,borderRadius:15,backgroundColor:d.panel,borderWidth:1,borderColor:d.line,alignItems:"center",justifyContent:"center"},card:{borderRadius:22,borderWidth:1,padding:16,marginBottom:12},hero:{padding:20,backgroundColor:d.panel2},eyebrow:{color:d.accent,fontSize:10,fontWeight:"900",letterSpacing:1.5},heroTitle:{fontSize:25,fontWeight:"900",letterSpacing:-.6,marginTop:10},heroRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:22},heroNumber:{fontSize:36,fontWeight:"900",color:d.text},ring:{width:66,height:66,borderRadius:33,borderWidth:5,borderColor:d.accent,alignItems:"center",justifyContent:"center"},sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:17,marginBottom:10},sectionTitle:{fontSize:16,fontWeight:"800"},grid:{flexDirection:"row",flexWrap:"wrap",gap:10,marginBottom:5},metricValue:{fontSize:20,fontWeight:"900",marginTop:9},small:{fontSize:12},smallMuted:{fontSize:11,color:d.muted},rowBetween:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},cardTitle:{fontSize:15,fontWeight:"800",color:d.text,marginBottom:5},bigValue:{fontSize:23,fontWeight:"900"},addBtn:{paddingHorizontal:14,paddingVertical:10,borderRadius:13},quickGrid:{flexDirection:"row",flexWrap:"wrap",gap:9},quick:{width:"48%",padding:15,borderRadius:18,borderWidth:1,gap:8},pageTitle:{fontSize:29,fontWeight:"900",letterSpacing:-.8,marginTop:4},pill:{paddingHorizontal:12,paddingVertical:9,borderRadius:30,borderWidth:1},tags:{flexDirection:"row",flexWrap:"wrap",gap:7,marginTop:14,marginBottom:5},primaryBtn:{marginTop:16,padding:14,borderRadius:14,alignItems:"center"},btnText:{color:d.onAccent,fontWeight:"900"},secondaryBtn:{marginTop:12,padding:12,borderRadius:13,borderWidth:1,alignItems:"center"},chartBars:{height:125,flexDirection:"row",alignItems:"flex-end",justifyContent:"space-around",marginTop:20},barCol:{alignItems:"center",gap:7},bar:{width:18,borderRadius:8,minHeight:10},tiny:{fontSize:9,color:d.muted,lineHeight:14},meal:{flexDirection:"row",alignItems:"center",gap:12,paddingVertical:13},macroRow:{flexDirection:"row",gap:14,marginTop:19},tabBar:{height:66,borderTopWidth:1,flexDirection:"row",justifyContent:"space-around",alignItems:"center",paddingBottom:Platform.OS==="ios"?4:0},tab:{alignItems:"center",justifyContent:"center",gap:3,flex:1},bubble:{maxWidth:"88%",padding:14,borderRadius:18,borderWidth:1},promptRow:{flexDirection:"row",flexWrap:"wrap",gap:7},chatInput:{flexDirection:"row",alignItems:"center",borderWidth:1,borderRadius:18,paddingLeft:14,paddingRight:7},sendBtn:{width:36,height:36,borderRadius:13,alignItems:"center",justifyContent:"center"}
});}
