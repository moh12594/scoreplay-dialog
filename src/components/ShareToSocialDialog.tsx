import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getPlatformColor } from "@/lib/sharing";
import { SocialIcon } from "./ui/social-icon";
import { useQuery } from "@tanstack/react-query";
import { fetchProfiles } from "@/lib/api";

interface ShareToSocialDialogProps {
  isDialogOpen: boolean;
  onOpenChange: (isDialogOpen: boolean) => void;
}

export function ShareToSocialDialog({ isDialogOpen, onOpenChange }: ShareToSocialDialogProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Record<string, boolean>>({});
  const [postTitle, setPostTitle] = useState("");
  const [description, setDescription] = useState("");
  const [brandingPreset, setBrandingPreset] = useState("");
  const { data, isLoading, isError } = useQuery({
    queryKey: ["fetch-profiles"],
    queryFn: fetchProfiles,
  })

  const handlePlatformToggle = (profileId: number, platform: string) => {
    const key = `${profileId}-${platform}`;
    setSelectedPlatforms(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleCancel = () => {
    onOpenChange(false);
    // Reset form
    setPostTitle("");
    setDescription("");
    setBrandingPreset("");
    setSelectedPlatforms({});
  };

  const handleShareToSocials = () => {
    const selectedItems = Object.entries(selectedPlatforms)
      .filter(([, selected]) => selected)
      .map(([key]) => key);
    
    console.log('Sharing to:', selectedItems);
    console.log('Post details:', { postTitle, description, brandingPreset });
    onOpenChange(false);
  };

  if (isError) {
  <Dialog open={isDialogOpen} onOpenChange={onOpenChange}>
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <DialogTitle className="text-xl font-semibold">Oups, an error has occured, please retry !</DialogTitle>
      </DialogHeader>
      <div className="flex justify-end gap-3 pt-6 border-t">
        <Button variant="outline" onClick={handleCancel}>
          Cancel
        </Button>
      </div>
    </DialogContent>
  </Dialog>
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="text-xl font-semibold">Share to Social Media</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Share to Profiles */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Share to Profiles</h3>
              {isLoading ? (
                <div className="space-y-4">
                  <div className="h-20 bg-muted animate-pulse rounded-lg" />
                  <div className="h-20 bg-muted animate-pulse rounded-lg" />
                </div>
              ) : (
                <div className="space-y-6">
                  {data?.items.map((profile) => (
                    <div key={profile.id} className="space-y-3">
                      <h4 className="font-medium text-muted-foreground">{profile.name}</h4>
                      <div className="space-y-3">
                        {profile.platforms.map((platform) => (
                          <div
                            key={`${profile.id}-${platform}`}
                            className="flex items-center justify-between"
                          >
                            <div className="flex items-center space-x-3">
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: getPlatformColor(platform) }}
                              >
                                <SocialIcon platform={platform} />
                              </div>
                              <span className="text-sm font-medium capitalize">
                                {platform}
                              </span>
                            </div>
                            <Switch
                              checked={selectedPlatforms[`${profile.id}-${platform}`] || false}
                              onCheckedChange={() => handlePlatformToggle(profile.id, platform)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Branding Presets & Post Details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Branding Presets</h3>
              <div className="space-y-2">
                <Label htmlFor="branding-preset">Select Branding Preset</Label>
                <Select value={brandingPreset} onValueChange={setBrandingPreset}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select preset..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="preset1">Preset 1</SelectItem>
                    <SelectItem value="preset2">Preset 2</SelectItem>
                    <SelectItem value="preset3">Preset 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Post details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="post-title" className="flex items-center gap-1">
                    Post Title
                    <span className="text-muted-foreground">ⓘ</span>
                  </Label>
                  <Input
                    id="post-title"
                    value={postTitle}
                    onChange={(event) => setPostTitle(event.target.value)}
                    placeholder="Enter post title..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="flex items-center gap-1">
                    Description/Caption
                    <span className="text-muted-foreground">ⓘ</span>
                  </Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Enter description..."
                    className="min-h-[120px] resize-none"
                    maxLength={2000}
                  />
                  <div className="text-right text-sm text-muted-foreground">
                    Character count {description.length}/2000
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 pt-6 border-t">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleShareToSocials} className="px-6">
            Share to socials
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}