import { PageLayout, SectionLayout, ContentContainer } from "@/components/layout/Wrappers";
import { SectionTransition } from "@/components/layout/SectionTransition";
import { HeroScene } from "@/features/hero";
import { TimelineScene } from "@/features/timeline";
import { GalleryScene } from "@/features/gallery";
import { MemoryMapScene } from "@/features/memory-map";
import { RelationshipWrappedScene } from "@/features/relationship-wrapped";
import { ReasonsScene } from "@/features/reasons";
import { MiniGamesScene } from "@/features/mini-games";
import { LettersScene } from "@/features/letters";
import { VoiceMessagesScene } from "@/features/voice-messages";
import { VideoMemoriesScene } from "@/features/video-memories";
import { AIChatScene } from "@/features/ai-chat";
import { TimeCapsuleScene } from "@/features/time-capsule";
import { SecretRoomScene } from "@/features/secret-room";
import { CountdownSection } from "@/features/countdown";
import { BirthdayScene } from "@/features/birthday";
import { EndingScene } from "@/features/ending";

export default function Home() {
  return (
    <PageLayout>
      <HeroScene />
      
      {/* 
        This is a temporary filler section to demonstrate scrolling for the navigation. 
        It will be replaced by actual story sections in future prompts.
      */}
      <SectionLayout id="journey" className="bg-black/20">
        <ContentContainer className="flex flex-col justify-center items-center text-center">
          <SectionTransition>
            <h2 className="text-3xl font-bold text-white/50 mb-4">The Journey Begins Here</h2>
            <p className="text-[#A1A1AA]">More sections will be added soon...</p>
          </SectionTransition>
        </ContentContainer>
      </SectionLayout>

      <TimelineScene />
      <GalleryScene />
      <MemoryMapScene />
      <RelationshipWrappedScene />
      <ReasonsScene />
      <MiniGamesScene />
      <LettersScene />
      <VoiceMessagesScene />
      <VideoMemoriesScene />
      <AIChatScene />
      <TimeCapsuleScene />
      <SecretRoomScene />
      <CountdownSection />
      <BirthdayScene />
      <EndingScene />
    </PageLayout>
  );
}


