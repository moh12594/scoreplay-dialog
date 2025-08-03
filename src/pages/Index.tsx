import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ShareToSocialDialog } from "@/components/ShareToSocialDialog";

const Index = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold mb-4">Share to Social Media Dialog</h1>
        <p className="text-xl text-muted-foreground">
          ScorePlay social media sharing interface
        </p>
        <Button onClick={() => setIsDialogOpen(true)} size="lg">
          Open Share Dialog
        </Button>
        
        <ShareToSocialDialog 
          isDialogOpen={isDialogOpen} 
          onOpenChange={setIsDialogOpen}
        />
      </div>
    </div>
  );
};

export default Index;
