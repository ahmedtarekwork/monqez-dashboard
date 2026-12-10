import React, { useMemo, useState } from 'react';
import {
  Activity, AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, ArrowUp,
  Battery, Bell, Camera, Check, CheckCircle2, ChevronRight, CircleDot,
  ClipboardList, Cloud, Droplets, Flame, Gauge, Home, Info, MapPin,
  Menu, Radio, Settings, ShieldAlert, Thermometer, Video, Wifi, X,
  Zap, Bot, RotateCcw, Power, Waves, Footprints, Eye, Clock3
} from 'lucide-react';

const initialLogs = [
  { id: 1, time: '20:32:15', date: 'Dec 10, 2026', title: 'Fire detected — Zone A', type: 'detected', detail: 'Flame sensors detected fire from the right direction.' },
  { id: 2, time: '19:47:03', date: 'Dec 10, 2026', title: 'Fire extinguished', type: 'success', detail: 'Target temperature returned to safe range.' },
  { id: 3, time: '18:21:27', date: 'Dec 10, 2026', title: 'Fire detected — Zone B', type: 'detected', detail: 'Smoke and flame detection triggered an alert.' },
  { id: 4, time: '17:10:12', date: 'Dec 10, 2026', title: 'Fire extinguished', type: 'success', detail: 'Water spraying completed successfully.' }
];

const sensors = [
  { name: 'Flame sensors', model: '3 × directional', value: 'Right', state: 'Fire detected', tone: 'danger', icon: Flame },
  { name: 'Smoke & gas', model: 'MQ-2', value: 'Normal', state: 'Safe', tone: 'good', icon: Cloud },
  { name: 'Ambient temperature', model: 'DHT22', value: '34 °C', state: 'Normal', tone: 'good', icon: Thermometer },
  { name: 'IR surface temperature', model: 'MLX90614', value: '42 °C', state: 'Normal', tone: 'good', icon: Thermometer },
  { name: 'Distance', model: 'Ultrasonic', value: '28 cm', state: 'Clear path', tone: 'good', icon: Waves },
  { name: 'Edge detection', model: 'IR sensor', value: 'Safe', state: 'No edge detected', tone: 'good', icon: Eye },
  { name: 'Camera', model: 'ESP32-CAM', value: 'Connected', state: 'Streaming', tone: 'info', icon: Camera },
  { name: 'Water tank', model: 'Level sensor', value: '68%', state: 'Low soon', tone: 'warning', icon: Droplets },
  { name: 'Battery monitor', model: 'INA219', value: '72%', state: 'Healthy', tone: 'good', icon: Battery },
  { name: 'Gyroscope', model: 'MPU6050', value: 'Stable', state: 'Upright', tone: 'good', icon: RotateCcw },
  { name: 'Emergency stop', model: 'Physical button', value: 'Ready', state: 'Armed', tone: 'good', icon: ShieldAlert }
];

function MetricCard({ icon: Icon, label, value, sub, color, percent, points }) {
  return <article className="metric-card">
    <div className="metric-top">
      <span className={`metric-icon ${color}`}><Icon size={23} /></span>
      <span className="metric-sub">{sub}</span>
    </div>
    <div className="metric-value">{value}</div>
    <div className="metric-label">{label}</div>
    <div className="metric-bottom">
      {percent !== undefined ? <div className="meter"><span style={{ width: `${percent}%`, background: `var(--${color})` }} /></div> : <Sparkline points={points} color={color} />}
    </div>
  </article>;
}

function Sparkline({ points = '0,16 20,12 40,14 60,5 80,9 100,2 120,7 140,1', color = 'green' }) {
  return <svg className="sparkline" viewBox="0 0 140 22" preserveAspectRatio="none">
    <polyline points={points} fill="none" stroke={`var(--${color})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function SectionTitle({ icon: Icon, children, action }) {
  return <div className="section-title"><div><Icon size={18} /> <h2>{children}</h2></div>{action}</div>;
}

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [autonomous, setAutonomous] = useState(true);
  const [stopped, setStopped] = useState(false);
  const [spraying, setSpraying] = useState(true);
  const [alerts, setAlerts] = useState([
    { id: 1, title: 'Water level getting low', text: 'Current tank level is 18% in this demo alert.', time: '20:44:17', tone: 'warning' },
    { id: 2, title: 'Battery level low', text: 'Battery has dropped below the 20% threshold.', time: '20:43:50', tone: 'danger' }
  ]);
  const [logs, setLogs] = useState(initialLogs);
  const [mobileNav, setMobileNav] = useState(false);
  const [lastAction, setLastAction] = useState('Robot is moving towards the detected fire.');

  const status = stopped ? 'Emergency Stop Active' : autonomous ? 'Moving Towards Fire' : 'Manual Control';
  const addLog = (title, detail, type = 'action') => {
    const now = new Date();
    setLogs(prev => [{ id: Date.now(), time: now.toLocaleTimeString('en-GB'), date: 'Today', title, detail, type }, ...prev]);
  };
  const emergencyStop = () => {
    setStopped(true); setSpraying(false); setLastAction('Emergency stop activated. All motors and pump commands halted.');
    addLog('Emergency stop activated', 'Robot motion and water pump commands were stopped.', 'danger');
  };
  const resume = () => {
    setStopped(false); setLastAction('Robot system resumed. Check the area before moving.');
    addLog('Robot resumed', 'System returned from emergency stop.', 'action');
  };
  const control = (direction) => {
    if (stopped) return;
    setAutonomous(false); setLastAction(`Manual movement command: ${direction}.`);
    addLog(`Manual command: ${direction}`, 'A manual movement command was sent from the dashboard.');
  };
  const dismissAlert = id => setAlerts(prev => prev.filter(a => a.id !== id));

  const navItems = [
    { name: 'Dashboard', icon: Home }, { name: 'Fire Logs', icon: ClipboardList },
    { name: 'Sensors', icon: Activity }, { name: 'Settings', icon: Settings }
  ];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><Flame size={31} fill="currentColor" /></div>
        <div className="brand-name">Fire<span>Guard</span></div>
        <div className="brand-caption">SMART FIREFIGHTING ROBOT</div>
      </div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{navItems.map(({ name, icon: Icon }) => <button key={name} className={`nav-item ${activePage === name ? 'active' : ''}`} onClick={() => { setActivePage(name); setMobileNav(false); }}>
        <Icon size={18} /><span>{name}</span>{activePage === name && <ChevronRight size={15} className="nav-chevron" />}
      </button>)}</nav>
      <div className="sidebar-bottom">
        <div className="connection-card">
          <div className="connection-head"><span className="pulse-dot" /> <b>System connected</b></div>
          <small><Wifi size={13} /> Arduino link active</small>
          <small>Last update: just now</small>
        </div>
        <div className="profile"><div className="avatar">FG</div><div><b>Operator</b><small>Control station</small></div><Settings size={16} /></div>
      </div>
    </aside>

    <main className="main-content">
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button mobile-menu" onClick={() => setMobileNav(!mobileNav)}><Menu size={20} /></button>
          <div><div className="eyebrow">FIRE RESPONSE SYSTEM <span className="live-dot" /> LIVE</div><h1>{activePage === 'Dashboard' ? 'Command Center' : activePage}</h1></div>
        </div>
        <div className="topbar-right">
          <div className="robot-online"><span className="pulse-dot" /> Robot online</div>
          <button className="icon-button notification-button" title="Notifications"><Bell size={19} /><i>{alerts.length}</i></button>
          <div className="top-avatar">OP</div>
        </div>
      </header>

      {activePage === 'Dashboard' && <div className="page-content">
        <div className="welcome-row">
          <div><p className="muted">MONDAY, DECEMBER 10, 2026</p><h2>Robot overview <span className="wave">↗</span></h2><p className="muted">Monitor your firefighting robot and its environment.</p></div>
          <div className={`mode-pill ${stopped ? 'mode-stopped' : ''}`}><span className="mode-icon"><Bot size={17} /></span><span><small>OPERATION MODE</small><b>{stopped ? 'Emergency stopped' : autonomous ? 'Autonomous' : 'Manual'}</b></span><button disabled={stopped} className="mode-toggle" onClick={() => { setAutonomous(!autonomous); setLastAction(!autonomous ? 'Autonomous navigation enabled.' : 'Manual control enabled.'); addLog(!autonomous ? 'Autonomous mode enabled' : 'Manual mode enabled', 'Operating mode changed from dashboard.'); }}><span className={autonomous ? 'toggle-on' : ''} /></button></div>
        </div>

        <section className="metrics-grid">
          <MetricCard icon={Battery} label="Battery level" value="72%" sub="Healthy" color="green" percent={72} />
          <MetricCard icon={Droplets} label="Water tank" value="68%" sub="Good" color="blue" percent={68} />
          <MetricCard icon={Thermometer} label="Ambient temperature" value="34°C" sub="DHT22" color="orange" points="0,17 18,14 36,15 54,8 72,11 90,4 108,7 126,2 140,5" />
          <MetricCard icon={Thermometer} label="Surface temperature" value="42°C" sub="MLX90614" color="purple" points="0,18 18,12 36,15 54,8 72,10 90,3 108,9 126,4 140,2" />
          <MetricCard icon={Cloud} label="Smoke & gas" value="Normal" sub="MQ-2" color="green" points="0,15 18,16 36,10 54,13 72,6 90,9 108,3 126,7 140,2" />
        </section>

        <section className="main-grid">
          <article className="panel camera-panel">
            <SectionTitle icon={Video} action={<span className="live-badge"><i /> LIVE FEED</span>}>Live camera</SectionTitle>
            <div className="camera-view">
              <div className="camera-overlay"><span><CircleDot size={11} /> CAM-01 / ESP32-CAM</span><span>720P · 24 FPS</span></div>
              <div className="camera-scene">
                <div className="scene-glow" /><div className="flame-shape flame-one" /><div className="flame-shape flame-two" /><div className="flame-shape flame-three" />
                <div className="smoke smoke-one" /><div className="smoke smoke-two" />
                <div className="scene-ground" />
                <div className="robot-illustration"><div className="robot-top"><span /></div><div className="robot-body"><div className="robot-front" /><div className="robot-wheel left" /><div className="robot-wheel right" /><div className="water-nozzle" /></div></div>
                <div className="target-reticle"><span>FIRE TARGET</span></div>
              </div>
              <div className="camera-footer"><span><span className="pulse-dot" /> Signal stable</span><span>Demo camera preview</span><button className="camera-expand" title="Camera preview"><Eye size={15} /></button></div>
            </div>
            <div className="camera-note"><Info size={14} /> Connect your ESP32-CAM stream URL to display the real camera feed.</div>
          </article>

          <article className="panel status-panel">
            <SectionTitle icon={Bot}>Robot status</SectionTitle>
            <div className={`status-banner ${stopped ? 'stopped' : ''}`}><span className="status-symbol">{stopped ? <ShieldAlert size={24} /> : <Footprints size={24} />}</span><div><b>{status}</b><small>{stopped ? 'Awaiting operator resume' : 'Target detected · Zone A'}</small></div></div>
            <div className="progress-head"><span>Mission progress</span><b>{stopped ? 'Paused' : '67%'}</b></div><div className="progress-track"><span style={{ width: stopped ? '67%' : '67%' }} /></div>
            <div className="status-checks">
              <StatusLine ok={!stopped} label="Obstacle avoidance" value={stopped ? 'Paused' : 'Active'} />
              <StatusLine ok value="Yes" label="Fire detection" />
              <StatusLine ok={spraying && !stopped} label="Water spraying" value={spraying && !stopped ? 'Active' : 'Standby'} />
              <StatusLine ok label="Tilt / MPU6050" value="Stable" />
            </div>
            <div className="last-action"><Clock3 size={13} /><span>{lastAction}</span></div>
          </article>

          <article className="panel map-panel">
            <SectionTitle icon={MapPin} action={<span className="map-tag">SIMULATED MAP</span>}>Robot location</SectionTitle>
            <div className="map-view">
              <div className="map-grid-lines" />
              <div className="map-road road-a" /><div className="map-road road-b" /><div className="map-road road-c" />
              <div className="map-block block-a" /><div className="map-block block-b" /><div className="map-block block-c" /><div className="map-block block-d" />
              <div className="map-park" />
              <svg className="route-line" viewBox="0 0 400 220" preserveAspectRatio="none"><path d="M82 164 C120 130 138 150 174 115 S235 82 286 48" /></svg>
              <div className="map-robot"><Bot size={18} /></div><div className="map-fire"><Flame size={20} fill="currentColor" /></div>
              <div className="map-label robot-label">ROBOT</div><div className="map-label fire-label">FIRE ZONE A</div>
              <div className="map-legend"><span><i className="legend-blue" /> Robot</span><span><i className="legend-red" /> Fire</span><span><i className="legend-orange" /> Obstacle</span></div>
            </div>
          </article>

          <article className="panel control-panel">
            <SectionTitle icon={ShieldAlert}>Emergency controls</SectionTitle>
            <div className="controls-layout">
              <div className="stop-area">
                <button className={`emergency-button ${stopped ? 'is-stopped' : ''}`} onClick={stopped ? resume : emergencyStop} aria-label={stopped ? 'Resume robot' : 'Emergency stop'}>
                  {stopped ? <Power size={35} /> : <span className="stop-square" />}
                </button>
                <b>{stopped ? 'System stopped' : 'Emergency stop'}</b><small>{stopped ? 'Press to resume' : 'Stops the robot immediately'}</small>
              </div>
              <div className="direction-pad">
                <button disabled={stopped || autonomous} onClick={() => control('Forward')}><ArrowUp /><small>Forward</small></button>
                <div><button disabled={stopped || autonomous} onClick={() => control('Left')}><ArrowLeft /><small>Left</small></button><button disabled={stopped || autonomous} onClick={() => control('Right')}><ArrowRight /><small>Right</small></button></div>
                <button disabled={stopped || autonomous} onClick={() => control('Backward')}><ArrowDown /><small>Backward</small></button>
              </div>
            </div>
            <div className="control-bottom"><span>{autonomous ? 'Manual controls locked in auto mode' : 'Manual controls enabled'}</span><button className={`pump-button ${spraying ? 'pump-active' : ''}`} disabled={stopped} onClick={() => { setSpraying(!spraying); addLog(spraying ? 'Water pump stopped' : 'Water pump activated', 'Pump state changed manually.'); }}>{spraying ? 'Stop pump' : 'Start pump'} <Droplets size={14} /></button></div>
          </article>

          <article className="panel sensors-panel">
            <SectionTitle icon={Activity} action={<button className="text-action" onClick={() => setActivePage('Sensors')}>All sensors <ChevronRight size={14} /></button>}>Sensor readings</SectionTitle>
            <div className="sensor-compact">
              {sensors.slice(0, 7).map((s, i) => <div className="sensor-row" key={s.name}><span className={`sensor-icon ${s.tone}`}><s.icon size={15} /></span><div className="sensor-name"><b>{s.name}</b><small>{s.model}</small></div><span className={`sensor-value ${s.tone}`}>{s.value}</span></div>)}
            </div>
          </article>

          <article className="panel alerts-panel">
            <SectionTitle icon={Bell} action={<span className="alert-count">{alerts.length} active</span>}>Alerts & warnings</SectionTitle>
            {alerts.length === 0 ? <div className="empty-state"><CheckCircle2 size={22} /><span>All clear. No active alerts.</span></div> : alerts.map(a => <div className={`alert-item ${a.tone}`} key={a.id}><div className="alert-icon"><AlertTriangle size={18} /></div><div className="alert-copy"><b>{a.title}</b><p>{a.text}</p><small>{a.time}</small></div><button onClick={() => dismissAlert(a.id)} aria-label="Dismiss alert"><X size={15} /></button></div>)}
          </article>

          <article className="panel logs-panel">
            <SectionTitle icon={Flame} action={<button className="text-action" onClick={() => setActivePage('Fire Logs')}>View all <ChevronRight size={14} /></button>}>Recent fire logs</SectionTitle>
            <div className="log-list">{logs.slice(0, 4).map(log => <div className="log-row" key={log.id}><span className={`log-dot ${log.type}`} /><div className="log-info"><b>{log.title}</b><small>{log.date} · {log.time}</small></div><ChevronRight size={15} /></div>)}</div>
          </article>
        </section>

        <section className="panel timeline-panel">
          <SectionTitle icon={Activity}>Mission timeline</SectionTitle>
          <div className="timeline">
            {[['20:32','Fire detected',Flame,'red'],['20:32','Moving to target',Bot,'green'],['20:33','Water spraying',Droplets,'blue'],['20:35','Fire extinguished',CheckCircle2,'green']].map(([time,label,Icon,tone],i) => <div className="timeline-step" key={label}><div className={`timeline-icon ${tone}`}><Icon size={17} /></div><b>{time}</b><span>{label}</span></div>)}
          </div>
        </section>
        <footer className="footer-note">FIREGUARD CONTROL SYSTEM <span>·</span> FRONTEND DEMO — HARDWARE NOT CONNECTED</footer>
      </div>}

      {activePage === 'Fire Logs' && <div className="page-content subpage">
        <div className="subpage-heading"><div><p className="muted">INCIDENT MANAGEMENT</p><h2>Fire history</h2><p className="muted">Every detected fire and robot response in one place.</p></div><button className="secondary-button" onClick={() => setLogs(initialLogs)}><RotateCcw size={15} /> Reset demo logs</button></div>
        <div className="summary-strip"><div><small>TOTAL INCIDENTS</small><b>{logs.filter(l => l.type === 'detected').length}</b></div><div><small>SUCCESSFUL RESPONSES</small><b>{logs.filter(l => l.type === 'success').length}</b></div><div><small>RECENT ACTIVITY</small><b>{logs.length}</b></div></div>
        <div className="panel full-panel"><SectionTitle icon={ClipboardList}>Incident records</SectionTitle>{logs.map(log => <div className="full-log" key={log.id}><span className={`log-dot ${log.type}`} /><div><b>{log.title}</b><p>{log.detail}</p><small>{log.date} · {log.time}</small></div><span className={`record-tag ${log.type}`}>{log.type === 'success' ? 'Resolved' : log.type === 'detected' ? 'Detected' : 'Action'}</span></div>)}</div>
      </div>}

      {activePage === 'Sensors' && <div className="page-content subpage">
        <div className="subpage-heading"><div><p className="muted">HARDWARE TELEMETRY</p><h2>Sensor monitoring</h2><p className="muted">Live readings from the robot sensor suite.</p></div><span className="connected-label"><span className="pulse-dot" /> 11 sensors configured</span></div>
        <div className="sensor-grid">{sensors.map(s => <article className="panel sensor-card" key={s.name}><div className={`sensor-large-icon ${s.tone}`}><s.icon size={21} /></div><div className="sensor-card-title"><b>{s.name}</b><small>{s.model}</small></div><div className={`sensor-card-value ${s.tone}`}>{s.value}</div><div className="sensor-card-state"><span className={`state-dot ${s.tone}`} />{s.state}</div></article>)}</div>
        <div className="info-banner"><Info size={17} /><span>These are sample readings for the UI preview. Real values will come from your Arduino telemetry API.</span></div>
      </div>}

      {activePage === 'Settings' && <div className="page-content subpage">
        <div className="subpage-heading"><div><p className="muted">SYSTEM CONFIGURATION</p><h2>Settings</h2><p className="muted">Configure the dashboard connection and safety thresholds.</p></div></div>
        <div className="settings-grid">
          <div className="panel settings-card"><SectionTitle icon={Radio}>Device connection</SectionTitle><label>Arduino API endpoint<input defaultValue="http://192.168.1.100" /></label><label>ESP32-CAM stream URL<input defaultValue="http://192.168.1.101/stream" /></label><div className="settings-hint">Connection fields are placeholders until the hardware API is ready.</div><button className="primary-button" onClick={() => addLog('Connection settings saved', 'Demo settings were saved locally in the current UI state.')}>Save settings</button></div>
          <div className="panel settings-card"><SectionTitle icon={Gauge}>Safety thresholds</SectionTitle><label>Low battery alert (%)<input type="number" defaultValue="20" /></label><label>Low water alert (%)<input type="number" defaultValue="20" /></label><label>Obstacle distance (cm)<input type="number" defaultValue="25" /></label><div className="settings-hint">Thresholds shown here are editable UI examples.</div><button className="primary-button" onClick={() => addLog('Safety thresholds updated', 'Threshold values were updated in the demo interface.')}>Save thresholds</button></div>
        </div>
      </div>}
    </main>
  </div>;
}

function StatusLine({ ok, label, value }) {
  return <div className="status-line"><span className={ok ? 'check-icon' : 'warning-icon'}>{ok ? <Check size={12} /> : <AlertTriangle size={12} />}</span><span>{label}</span><b className={ok ? 'good-text' : 'warning-text'}>{value}</b></div>;
}