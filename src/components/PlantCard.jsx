export default function PlantCard({ plant, onWater, onDelete, selectedPlantId, onSelect }) {
  const isSelected = selectedPlantId === plant.id;
  const selectionModeActive = selectedPlantId !== null;

  console.log('PlantCard render:', plant.name, 'onSelect defined:', !!onSelect, 'modifiers will include onLongPressGesture');

  const handleTap = () => {
    if (selectionModeActive) {
      // In selection mode, tap triggers swap or deselect
      if (onSelect) onSelect(plant.id);
    } else {
      // Normal mode, tap waters the plant
      if (onWater) onWater(plant.id);
    }
  };

  return (
    <button
      onClick={handleTap}
      onLongPressPlant={() => {
        console.log('Long press triggered on plant:', plant.id, plant.name);
        if (onSelect) {
          console.log('Calling onSelect');
          onSelect(plant.id);
        } else {
          console.log('onSelect is not defined');
        }
      }}
      modifiers={`buttonStyle(.plain).onLongPressGesture(perform: longPressPlant)${isSelected ? '.overlay(selectionOverlay)' : ''}`}
    >
      <group template="plantMenu">
        <button onClick={() => onWater && onWater(plant.id)}>
          <label systemImage={plant.needsWater ? "drop.fill" : "drop"}>
            {plant.needsWater ? "Mark as Watered" : "Needs Water"}
          </label>
        </button>
        <button role=".destructive" onClick={() => onDelete && onDelete(plant.id)}>
          <label systemImage="trash">Delete</label>
        </button>
      </group>
      {isSelected && (
        <roundedrectangle cornerRadius="16" template="selectionOverlay" modifiers="stroke(.blue, lineWidth: 3)" />
      )}
      <vstack alignment=".leading" spacing="0" needsWater={plant.needsWater.toString()} modifiers={`frame(maxWidth: .infinity).aspectRatio(0.75, contentMode: .fill).contentShape(.rect).clipShape(.rect(cornerRadius: 16, style: .continuous)).glassEffect(${plant.needsWater ? '.regular.tint(.blue).interactive(true)' : '.regular.interactive(true)'}, in: .rect(cornerRadius: 16, style: .continuous)).animation(.snappy, value: needsWater)`}>
        {/* Plant Image - square aspect ratio */}
        <color name=".clear" modifiers="overlay(imageOverlay).clipped()">
          {plant.imageUrl ? (
            <asyncimage url={plant.imageUrl} template="imageOverlay">
              <asyncimage
                image
                template="phase.success"
                modifiers="resizable().aspectRatio(contentMode: .fill)"
              />
              <color name=".secondary.opacity(0.2)" template="phase.failure" modifiers="overlay(leafOverlay)">
                <image template="leafOverlay" systemName="leaf.fill" modifiers="font(.largeTitle).foregroundStyle(.secondary)" />
              </color>
            </asyncimage>
          ) : (
            <color name=".secondary.opacity(0.2)" template="imageOverlay" modifiers="overlay(leafOverlay)">
              <image template="leafOverlay" systemName="leaf.fill" modifiers="font(.largeTitle).foregroundStyle(.secondary)" />
            </color>
          )}
        </color>

        {/* Plant Info */}
        <vstack alignment=".leading" spacing="4" modifiers="padding(12).frame(maxWidth: .infinity, alignment: .leading)">
          <hstack>
            <text modifiers="font(.headline)">{plant.name}</text>
            <spacer />
            {plant.needsWater && (
              <image systemName="drop.fill" modifiers="foregroundStyle(.blue)" />
            )}
          </hstack>
          <hstack>
            <text modifiers="font(.caption).foregroundStyle(.secondary)">{plant.species}</text>
            <spacer />
          </hstack>
          <hstack spacing="4" modifiers="padding(.top, 4)">
            <image systemName="location.fill" modifiers="font(.caption2).foregroundStyle(.secondary)" />
            <text modifiers="font(.caption2).foregroundStyle(.secondary)">{plant.room}</text>
          </hstack>
        </vstack>
      </vstack>
    </button>
  )
}
