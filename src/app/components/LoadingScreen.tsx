import { motion } from 'motion/react';

// Notice: We removed 'onLoadingComplete' from props because the Parent controls removal now.
export function LoadingScreen() { 
  
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white"
    >
      <div className="flex flex-col items-center gap-8">
        {/* Animated Logo */}
        <div className="relative">
          {/* Tooth outline with heart - pulsating animation */}
          <motion.svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            className="relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Tooth shape */}
            <motion.path
              d="M70 50 C50 50, 40 60, 40 80 L40 140 C40 160, 50 170, 60 170 L80 170 C90 170, 100 160, 100 140 L100 120 L100 140 C100 160, 110 170, 120 170 L140 170 C150 170, 160 160, 160 140 L160 80 C160 60, 150 50, 130 50 C120 50, 110 55, 100 60 C90 55, 80 50, 70 50 Z"
              stroke="#dc2626"
              strokeWidth="4"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
            />

            {/* Heart inside tooth */}
            <motion.path
              d="M100 85 L95 80 C90 75, 85 75, 82 78 C79 81, 79 85, 82 88 L100 105 L118 88 C121 85, 121 81, 118 78 C115 75, 110 75, 105 80 Z"
              fill="#dc2626"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Smile curve */}
            <motion.path
              d="M50 190 Q100 200, 150 190"
              stroke="#1e3a8a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.svg>

          {/* Pulsating glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-blue-100 opacity-30 blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Loading text */}
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">Smile 'n Care</p>
          <p className="text-sm text-muted-foreground mt-2 animate-pulse">Loading your dental experience...</p>
        </div>
      </div>
    </motion.div>
  );
}