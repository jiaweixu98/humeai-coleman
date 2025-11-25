import { useVoice } from "@humeai/voice-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "./ui/button";
import { Phone } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function StartCall({ configId }: { configId?: string }) {
  const { status, connect } = useVoice();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleStartCall = async () => {
    setIsConnecting(true);
    
    try {
      console.log('🔄 Fetching fresh access token...');
      
      // Fetch a fresh access token each time (no cache)
      const response = await fetch('/api/get-token', {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache',
        },
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Failed to fetch token:', response.status, errorText);
        throw new Error(`Failed to fetch access token: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Token response received:', { 
        hasToken: !!data.accessToken,
        tokenLength: data.accessToken?.length,
        tokenPreview: data.accessToken?.substring(0, 20) + '...'
      });
      
      const { accessToken } = data;
      
      if (!accessToken) {
        console.error('❌ No access token in response');
        throw new Error('No access token received');
      }

      console.log('🔌 Connecting to Hume with fresh token...');
      await connect({ 
        auth: { type: "accessToken", value: accessToken },
        configId, 
        // additional options can be added here
        // like resumedChatGroupId and sessionSettings
      });
      
      console.log('✅ Connected successfully!');
    } catch (error) {
      console.error('❌ Error starting call:', error);
      toast.error("Unable to start call: " + (error instanceof Error ? error.message : 'Unknown error'));
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <AnimatePresence>
      {status.value !== "connected" ? (
        <motion.div
          className={"fixed inset-0 p-4 flex items-center justify-center bg-background"}
          initial="initial"
          animate="enter"
          exit="exit"
          variants={{
            initial: { opacity: 0 },
            enter: { opacity: 1 },
            exit: { opacity: 0 },
          }}
        >
          <AnimatePresence>
            <motion.div
              variants={{
                initial: { scale: 0.5 },
                enter: { scale: 1 },
                exit: { scale: 0.5 },
              }}
            >
              <Button
                className={"z-50 flex items-center gap-1.5 rounded-full"}
                onClick={handleStartCall}
                disabled={isConnecting}
              >
                <span>
                  <Phone
                    className={"size-4 opacity-50 fill-current"}
                    strokeWidth={0}
                  />
                </span>
                <span>{isConnecting ? "Connecting..." : "Start Call"}</span>
              </Button>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
