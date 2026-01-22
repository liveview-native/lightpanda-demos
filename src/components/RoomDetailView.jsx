import { useState } from 'react'
import PlantCard from './PlantCard'
import { AddPlantFormForRoom } from './AddPlantForm'

export default function RoomDetailView({ room, plants, onWater, onDelete, onAddPlant, selectedPlantId, onSelectPlant, allRooms, defaultRoom }) {
  const [showAddPlant, setShowAddPlant] = useState(false);

  return (
    <scrollview
      showAddPlant={showAddPlant.toString()}
      onShowAddPlantChanged={(e) => setShowAddPlant(e.detail.value)}
      modifiers={`navigationTitle('${room}').sheet(isPresented: $showAddPlant, content: addPlantSheet)`}
    >
      <group template="addPlantSheet">
        <AddPlantFormForRoom rooms={allRooms} defaultRoom={defaultRoom} onAddPlant={onAddPlant} onDismiss={() => setShowAddPlant(false)} />
      </group>
      <vstack alignment=".leading" spacing="20" modifiers="padding()">
        <lazyvgrid columns={JSON.stringify([{ size: { flexible: {} } }, { size: { flexible: {} } }])} spacing="16" modifiers="frame(maxWidth: .infinity)">
          {plants.map(plant => (
            <PlantCard key={plant.id} plant={plant} onWater={onWater} onDelete={onDelete} selectedPlantId={selectedPlantId} onSelect={onSelectPlant} />
          ))}
        </lazyvgrid>
        {plants.length === 0 && (
          <vstack
            spacing="8"
            onTapEmptyState={() => setShowAddPlant(true)}
            modifiers="frame(maxWidth: .infinity).padding(.top, 40).onTapGesture(perform: tapEmptyState)"
          >
            <image systemName="leaf" modifiers="font(.largeTitle).foregroundStyle(.secondary)" />
            <text modifiers="foregroundStyle(.secondary)">No plants in this room</text>
            <text modifiers="font(.caption).foregroundStyle(.tertiary)">Tap to add a plant</text>
          </vstack>
        )}
      </vstack>
    </scrollview>
  )
}
