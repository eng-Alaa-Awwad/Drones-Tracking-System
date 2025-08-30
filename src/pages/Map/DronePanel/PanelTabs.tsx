import { motion } from "motion/react";

function PanelTabs({ openTab, onSelectTab }: { openTab: string; onSelectTab: (tab: string) => void }) {
  return (
    <div className="flex items-start justify-start gap-3 font-semibold px-4 my-3">
      <button
        onClick={() => onSelectTab("drone")}
        className="capitalize text-zinc-400 hover:text-zinc-50 cursor-pointer"
      >
        <h3>drones</h3>
        {openTab === "drone" && <motion.div layoutId="tab" className="w-full bg-red-600 h-1"></motion.div>}
      </button>
      <button
        onClick={() => onSelectTab("flights-history")}
        className="capitalize text-zinc-400 hover:text-zinc-50 cursor-pointer"
      >
        <h3>flights history</h3>
        {openTab === "flights-history" && <motion.div layoutId="tab" className="w-full bg-red-600 h-1"></motion.div>}
      </button>
    </div>
  );
}

export default PanelTabs;
