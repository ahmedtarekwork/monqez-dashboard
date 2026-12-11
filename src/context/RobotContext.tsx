import {
  createContext,
  useContext,
  useState,
  // types
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import { initialLogs } from "../data/robotData";

// types
import type { Alert, Log } from "../statics/types";

const RobotContext = createContext<{
  autonomous: boolean;
  setAutonomous: Dispatch<SetStateAction<boolean>>;
  stopped: boolean;
  setStopped: Dispatch<SetStateAction<boolean>>;
  spraying: boolean;
  setSpraying: Dispatch<SetStateAction<boolean>>;
  logs: Log[];
  setLogs: Dispatch<SetStateAction<Log[]>>;
  alerts: Alert[];
  setAlerts: Dispatch<SetStateAction<Alert[]>>;
  lastAction: string;
  setLastAction: Dispatch<SetStateAction<string>>;
  addLog: (title: string, detail: string, type?: string) => void;
  emergencyStop: () => void;
  resume: () => void;
  control: (direction: "forward" | "backward" | "right" | "left") => void;
  dismissAlert: (id: number) => void;
}>({
  autonomous: true,
  setAutonomous: () => {},
  stopped: false,
  setStopped: () => {},
  spraying: true,
  setSpraying: () => {},
  logs: [],
  setLogs: () => {},
  alerts: [],
  setAlerts: () => {},
  lastAction: "",
  setLastAction: () => {},
  addLog: () => {},
  emergencyStop: () => {},
  resume: () => {},
  control: () => {},
  dismissAlert: () => {},
});

type Props = {
  children: ReactNode;
};

export function RobotProvider({ children }: Props) {
  const [autonomous, setAutonomous] = useState(true);
  const [stopped, setStopped] = useState(false);
  const [spraying, setSpraying] = useState(true);
  const [logs, setLogs] = useState(initialLogs);
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: "Water level getting low",
      text: "Current tank level is 18% in this demo alert.",
      time: "20:44:17",
      tone: "warning",
    },
    {
      id: 2,
      title: "Battery level low",
      text: "Battery has dropped below the 20% threshold.",
      time: "20:43:50",
      tone: "danger",
    },
  ]);
  const [lastAction, setLastAction] = useState(
    "Robot is moving towards the detected fire.",
  );
  const addLog = (title: string, detail: string, type = "action") => {
    const now = new Date();
    setLogs((prev) => [
      {
        id: Date.now(),
        time: now.toLocaleTimeString("en-GB"),
        date: "Today",
        title,
        detail,
        type,
      },
      ...prev,
    ]);
  };
  const emergencyStop = () => {
    setStopped(true);
    setSpraying(false);
    setLastAction(
      "Emergency stop activated. All motors and pump commands halted.",
    );
    addLog(
      "Emergency stop activated",
      "Robot motion and water pump commands were stopped.",
      "danger",
    );
  };
  const resume = () => {
    setStopped(false);
    setLastAction("Robot system resumed. Check the area before moving.");
    addLog("Robot resumed", "System returned from emergency stop.", "action");
  };
  const control = (direction: "forward" | "backward" | "right" | "left") => {
    if (stopped) return;
    setAutonomous(false);
    setLastAction(`Manual movement command: ${direction}.`);
    addLog(
      `Manual command: ${direction}`,
      "A manual movement command was sent from the dashboard.",
    );
  };
  const dismissAlert = (id: number) =>
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  const value = {
    autonomous,
    setAutonomous,
    stopped,
    setStopped,
    spraying,
    setSpraying,
    logs,
    setLogs,
    alerts,
    setAlerts,
    lastAction,
    setLastAction,
    addLog,
    emergencyStop,
    resume,
    control,
    dismissAlert,
  };
  return (
    <RobotContext.Provider value={value}>{children}</RobotContext.Provider>
  );
}
export const useRobot = () => {
  const context = useContext(RobotContext);
  if (!context) throw new Error("useRobot must be used inside RobotProvider");
  return context;
};
