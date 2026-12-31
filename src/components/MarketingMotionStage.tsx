import { motion } from 'framer-motion';
import { Tilt3D } from './MotionPrimitives';

/**
 * Custom 3D Adlobo Wolf + Marketing illustration floating freely on open white space
 * with cursor-reactive 3D tilt depth and zero box borders.
 */
export function MarketingMotionStage() {
  return (
    <Tilt3D intensity={12} className="w-full flex items-center justify-center">
      <div className="relative flex items-center justify-center w-full max-w-[540px] mx-auto">
        <motion.img
          src="/wolf-hero.png"
          alt="Adlobo 3D Wolf Performance Marketing"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-auto object-contain drop-shadow-[0_28px_36px_rgba(17,18,20,0.14)] select-none"
        />
      </div>
    </Tilt3D>
  );
}
