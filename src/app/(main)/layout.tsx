import ReadingNudgeModal from "@/components/layout/ReadingNudgeModal"
import Navbar from "@/components/layout/Navbar"
import MobileBottomNav from "@/components/layout/MobileBottomNav"
import styles from "./layout.module.css"
import { StudyRoomProvider } from "@/context/StudyRoomContext"

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <StudyRoomProvider>
      <Navbar />
      <ReadingNudgeModal />
      <main className={styles.main}>
        {children}
      </main>
      <MobileBottomNav />
    </StudyRoomProvider>
  )
}
