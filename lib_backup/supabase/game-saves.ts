import { supabase, TABLES } from './client'
import type { GameSave } from './client'

export class CloudSaveService {
  // Save game to cloud
  async saveGame(userId: string, saveName: string, gameState: any, metadata: any): Promise<{ success: boolean; error?: string; saveId?: string }> {
    try {
      // Check if save already exists
      const existingSave = await this.getSaveByName(userId, saveName)
      
      if (existingSave) {
        // Update existing save
        const { error } = await supabase
          .from(TABLES.GAME_SAVES)
          .update({
            game_state: gameState,
            metadata: {
              ...metadata,
              save_count: (existingSave.metadata.save_count || 0) + 1,
              last_played: new Date().toISOString()
            },
            updated_at: new Date().toISOString()
          })
          .eq('id', existingSave.id)

        if (error) throw error

        return { success: true, saveId: existingSave.id }
      } else {
        // Create new save
        const { data, error } = await supabase
          .from(TABLES.GAME_SAVES)
          .insert({
            user_id: userId,
            save_name: saveName,
            game_state: gameState,
            metadata: {
              ...metadata,
              save_count: 1,
              last_played: new Date().toISOString()
            }
          })
          .select()
          .single()

        if (error) throw error

        return { success: true, saveId: data.id }
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Load game from cloud
  async loadGame(userId: string, saveName: string): Promise<{ success: boolean; error?: string; gameState?: any; metadata?: any }> {
    try {
      const save = await this.getSaveByName(userId, saveName)
      
      if (!save) {
        return { success: false, error: 'Save not found' }
      }

      return { 
        success: true, 
        gameState: save.game_state, 
        metadata: save.metadata 
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Get all saves for a user
  async getUserSaves(userId: string): Promise<GameSave[]> {
    try {
      const { data, error } = await supabase
        .from(TABLES.GAME_SAVES)
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching user saves:', error)
      return []
    }
  }

  // Get save by name
  async getSaveByName(userId: string, saveName: string): Promise<GameSave | null> {
    try {
      const { data, error } = await supabase
        .from(TABLES.GAME_SAVES)
        .select('*')
        .eq('user_id', userId)
        .eq('save_name', saveName)
        .single()

      if (error) throw error
      return data
    } catch (error) {
      return null
    }
  }

  // Delete save
  async deleteSave(userId: string, saveName: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from(TABLES.GAME_SAVES)
        .delete()
        .eq('user_id', userId)
        .eq('save_name', saveName)

      if (error) throw error

      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Auto-save functionality
  async autoSave(userId: string, gameState: any, metadata: any): Promise<{ success: boolean; error?: string }> {
    return this.saveGame(userId, 'autosave', gameState, metadata)
  }

  // Quick save
  async quickSave(userId: string, gameState: any, metadata: any): Promise<{ success: boolean; error?: string }> {
    return this.saveGame(userId, 'quicksave', gameState, metadata)
  }

  // Load auto-save
  async loadAutoSave(userId: string): Promise<{ success: boolean; error?: string; gameState?: any; metadata?: any }> {
    return this.loadGame(userId, 'autosave')
  }

  // Load quick save
  async loadQuickSave(userId: string): Promise<{ success: boolean; error?: string; gameState?: any; metadata?: any }> {
    return this.loadGame(userId, 'quicksave')
  }

  // Export save data
  async exportSave(userId: string, saveName: string): Promise<{ success: boolean; error?: string; data?: string }> {
    try {
      const save = await this.getSaveByName(userId, saveName)
      
      if (!save) {
        return { success: false, error: 'Save not found' }
      }

      const exportData = {
        ...save,
        exported_at: new Date().toISOString(),
        export_version: '1.0.0'
      }

      return { 
        success: true, 
        data: JSON.stringify(exportData, null, 2) 
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Import save data
  async importSave(userId: string, saveDataJson: string, saveName: string): Promise<{ success: boolean; error?: string }> {
    try {
      const saveData = JSON.parse(saveDataJson)
      
      // Validate save data structure
      if (!saveData.game_state || !saveData.metadata) {
        return { success: false, error: 'Invalid save data format' }
      }

      // Import the save
      const result = await this.saveGame(userId, saveName, saveData.game_state, saveData.metadata)
      
      if (!result.success) {
        return result
      }

      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Sync local saves with cloud
  async syncSaves(userId: string, localSaves: any[]): Promise<{ success: boolean; synced: number; errors: string[] }> {
    const errors: string[] = []
    let synced = 0

    for (const localSave of localSaves) {
      try {
        const result = await this.saveGame(
          userId, 
          localSave.name, 
          localSave.gameState, 
          localSave.metadata
        )
        
        if (result.success) {
          synced++
        } else {
          errors.push(`Failed to sync ${localSave.name}: ${result.error}`)
        }
      } catch (error: any) {
        errors.push(`Error syncing ${localSave.name}: ${error.message}`)
      }
    }

    return {
      success: errors.length === 0,
      synced,
      errors
    }
  }
}

export const cloudSaveService = new CloudSaveService()
