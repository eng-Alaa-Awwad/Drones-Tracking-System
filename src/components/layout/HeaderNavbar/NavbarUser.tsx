import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import UserIcon from "../../../assets/icons/user.svg?react";

function NavbarUser() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      {/* For Large Screen */}
      <div className="hidden lg:flex flex-col items-start justify-start text-sm text-zinc-300 capitalize border-s p-3 border-s-zinc-500 h-full">
        <span className="">
          hello, <span className="text-white font-bold">mohamed omer</span>
        </span>
        <span className="text-zinc-400">technical support</span>
      </div>
      {/* For Small Screen */}
      <div className="lg:hidden relative cursor-pointer capitalize">
        <div onClick={() => setIsOpen((pre) => !pre)}>
          <UserIcon />
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="absolute top-[calc(100%+20px)] right-0 z-[100] bg-zinc-700 p-5 rounded-xl w-72"
            >
              <div className="">
                <div className="text-white font-bold">mohamed omer</div>
              </div>
              <div className="text-zinc-400">technical support</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default NavbarUser;
