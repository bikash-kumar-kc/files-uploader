import { motion } from "framer-motion";
import { Library } from "lucide-react";

const containerVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

type IAuthType = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};
const AuthCard = ({ title, subtitle, children }: IAuthType) => {
  return (
    <main className="min-h-screen bg-[#171717] flex items-center justify-center p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md rounded-md border border-neutral-800 bg-neutral-900 shadow-2xl p-8"
      >
        {/* <motion.div
          variants={itemVariants}
          className="flex justify-center mb-6"
        >
          <div className="w-16 h-16 rounded-full bg-violet-600 flex items-center justify-center">
            <Library className="text-white" size={30} />
          </div>
        </motion.div> */}

        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">{title}</h1>

          <p className="text-neutral-400 mt-2">{subtitle}</p>
        </motion.div>

        <motion.div variants={itemVariants}>{children}</motion.div>
      </motion.div>
    </main>
  );
};

export default AuthCard;
