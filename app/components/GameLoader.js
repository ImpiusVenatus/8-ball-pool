'use client'

import { useEffect, useRef } from 'react'

export default function GameLoader() {
  const scriptsLoaded = useRef(false)

  useEffect(() => {
    if (scriptsLoaded.current) return
    scriptsLoaded.current = true

    // Load scripts in the correct order
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.src = src
        script.onload = resolve
        script.onerror = reject
        document.body.appendChild(script)
      })
    }

    const loadScripts = async () => {
      try {
        // Load scripts in the exact order from index.html
        await loadScript('/lib/script/system/Keys.js')
        await loadScript('/lib/script/system/Color.js')
        await loadScript('/lib/script/geom/Vector2.js')
        await loadScript('/lib/script/input/ButtonState.js')
        await loadScript('/lib/script/input/Keyboard.js')
        await loadScript('/lib/script/input/Mouse.js')
        await loadScript('/lib/script/Global.js')
        await loadScript('/lib/script/Canvas2D.js')
        await loadScript('/lib/script/game_objects/Score.js')
        await loadScript('/lib/script/game_objects/Ball.js')
        await loadScript('/lib/script/game_objects/Stick.js')
        await loadScript('/lib/script/menu/Label.js')
        await loadScript('/lib/script/menu/Button.js')
        await loadScript('/lib/script/menu/Menu.js')
        await loadScript('/lib/script/menu/MainMenu.js')
        await loadScript('/lib/script/AI/Opponent.js')
        await loadScript('/lib/script/AI/AIPolicy.js')
        await loadScript('/lib/script/AI/AITrainer.js')
        await loadScript('/lib/script/game_objects/Player.js')
        await loadScript('/lib/script/GamePolicy.js')
        await loadScript('/lib/script/GameWorld.js')
        await loadScript('/lib/script/Game.js')
        await loadScript('/lib/script/Assets.js')
        
        // Wait a bit to ensure all scripts are fully initialized
        await new Promise(resolve => setTimeout(resolve, 100))
        
        // Initialize game after all scripts are loaded
        if (typeof Game !== 'undefined' && typeof Game.start === 'function') {
          Game.start('gameArea', 'screen', 1500, 825)
        } else {
          console.error('Game object not properly initialized')
        }
      } catch (error) {
        console.error('Error loading game scripts:', error)
      }
    }

    loadScripts()
  }, [])

  return (
    <div id="gameArea">
      <canvas id="screen" width="2000" height="1000"></canvas>
    </div>
  )
}

