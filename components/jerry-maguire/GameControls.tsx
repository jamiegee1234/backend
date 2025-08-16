import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Pause, Save, Download, Settings } from "lucide-react"

interface GameControlsProps {
  isRunning: boolean
  onStartStop: () => void
  onSave: () => void
  onLoad: () => void
  onSpeedChange: (speed: number) => void
  currentSpeed: number
}

export function GameControls({
  isRunning,
  onStartStop,
  onSave,
  onLoad,
  onSpeedChange,
  currentSpeed
}: GameControlsProps) {
  const speedOptions = [
    { value: 0.1, label: '0.1x' },
    { value: 0.5, label: '0.5x' },
    { value: 1, label: '1x' },
    { value: 2, label: '2x' },
    { value: 5, label: '5x' },
    { value: 10, label: '10x' }
  ]

  return (
    <div className="flex items-center space-x-2">
      {/* Play/Pause Button */}
      <Button
        onClick={onStartStop}
        variant={isRunning ? "destructive" : "default"}
        size="sm"
        className="flex items-center space-x-2"
      >
        {isRunning ? (
          <>
            <Pause className="h-4 w-4" />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Play className="h-4 w-4" />
            <span>Play</span>
          </>
        )}
      </Button>

      {/* Game Speed Control */}
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600">Speed:</span>
        <Select value={currentSpeed.toString()} onValueChange={(value) => onSpeedChange(Number(value))}>
          <SelectTrigger className="w-20 h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {speedOptions.map((option) => (
              <SelectItem key={option.value} value={option.value.toString()}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Save/Load Buttons */}
      <Button onClick={onSave} variant="outline" size="sm" className="flex items-center space-x-2">
        <Save className="h-4 w-4" />
        <span>Save</span>
      </Button>

      <Button onClick={onLoad} variant="outline" size="sm" className="flex items-center space-x-2">
        <Download className="h-4 w-4" />
        <span>Load</span>
      </Button>

      {/* Settings Button */}
      <Button variant="ghost" size="sm" className="flex items-center space-x-2">
        <Settings className="h-4 w-4" />
        <span>Settings</span>
      </Button>
    </div>
  )
}
