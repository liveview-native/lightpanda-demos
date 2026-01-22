import { useState } from 'react'
import { PRESET_PLANTS } from '../data/plants'

export default function AddPlantForm({ rooms, onAddPlant }) {
  const [selectedPlant, setSelectedPlant] = useState('monstera');
  const [selectedRoom, setSelectedRoom] = useState(rooms[0] || '');
  const [customName, setCustomName] = useState('');
  const [customSpecies, setCustomSpecies] = useState('');
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isSpeciesFocused, setIsSpeciesFocused] = useState(false);

  const dismissSheet = () => {
    const sheetHost = document.querySelector('button[showAddPlant]');
    if (sheetHost) {
      sheetHost.setAttribute('showAddPlant', 'false');
    }
  };

  const isCustom = selectedPlant === 'custom';
  const selectedPreset = PRESET_PLANTS.find(p => p.id === selectedPlant);

  const handleAdd = () => {
    const plant = isCustom
      ? {
          name: customName || 'My Plant',
          species: customSpecies || 'Unknown',
          room: selectedRoom,
          imageUrl: '',
          needsWater: true,
          lastWatered: 'Never',
        }
      : {
          name: selectedPreset.name,
          species: selectedPreset.species,
          room: selectedRoom,
          imageUrl: selectedPreset.imageUrl,
          needsWater: true,
          lastWatered: 'Never',
        };
    onAddPlant(plant);
    dismissSheet();
  };

  return (
    <navigationstack>
      <form modifiers="navigationTitle('Add Plant').navigationBarTitleDisplayMode(.inline).toolbar(content: formToolbar)">
        <group template="formToolbar">
          <toolbaritem placement=".cancellationAction">
            <button onClick={dismissSheet} modifiers="keyboardShortcut(.cancelAction)">
              <text>Cancel</text>
            </button>
          </toolbaritem>
          <toolbaritem placement=".confirmationAction">
            <button onClick={handleAdd} modifiers="keyboardShortcut(.defaultAction)">
              <text modifiers="fontWeight(.semibold)">Add</text>
            </button>
          </toolbaritem>
        </group>

        <section>
          <text template="header">Plant Type</text>
          <picker
            selection={selectedPlant}
            onChange={(e) => {
              const value = e.target.value;
              setSelectedPlant(value);
              // Auto-focus custom name field when custom is selected
              // Use setTimeout to wait for the custom section to render
              if (value === 'custom') {
                setTimeout(() => setIsNameFocused(true), 100);
              }
            }}
          >
            <text template="label">Plant</text>
            <group template="content">
              {PRESET_PLANTS.map(plant => (
                <text key={plant.id} tag={plant.id}>{plant.name}</text>
              ))}
            </group>
          </picker>
        </section>

        {isCustom && (
          <section>
            <text template="header">Custom Plant</text>
            <textfield
              text={customName}
              isFocused={isNameFocused.toString()}
              onIsFocusedChanged={(e) => setIsNameFocused(e.detail.value === true || e.detail.value === 'true')}
              onTextChanged={(e) => setCustomName(e.detail.value)}
              modifiers="submitLabel(.next).textInputAutocapitalization(.words).autocorrectionDisabled().focused($isFocused).focusable()"
            >
              <text>Name</text>
            </textfield>
            <textfield
              text={customSpecies}
              isFocused={isSpeciesFocused.toString()}
              onIsFocusedChanged={(e) => setIsSpeciesFocused(e.detail.value === true || e.detail.value === 'true')}
              onTextChanged={(e) => setCustomSpecies(e.detail.value)}
              onSubmitSpecies={() => handleAdd()}
              modifiers="submitLabel(.done).autocorrectionDisabled().onSubmit(action: submitSpecies).focused($isFocused).focusable()"
            >
              <text>Species</text>
            </textfield>
          </section>
        )}

        <section>
          <text template="header">Location</text>
          <picker
            selection={selectedRoom}
            onChange={(e) => setSelectedRoom(e.target.value)}
          >
            <text template="label">Room</text>
            <group template="content">
              {rooms.map(room => (
                <text key={room} tag={room}>{room}</text>
              ))}
            </group>
          </picker>
        </section>

        {!isCustom && selectedPreset && (
          <section>
            <text template="header">Preview</text>
            <hstack modifiers="padding(.vertical, 8)">
              <asyncimage url={selectedPreset.imageUrl}>
                <asyncimage image template="phase.success" modifiers="resizable().aspectRatio(contentMode: .fill).frame(width: 60, height: 60).clipShape(.rect(cornerRadius: 8))" />
              </asyncimage>
              <vstack alignment=".leading" spacing="4" modifiers="padding(.leading, 12)">
                <text modifiers="font(.headline)">{selectedPreset.name}</text>
                <text modifiers="font(.caption).foregroundStyle(.secondary)">{selectedPreset.species}</text>
              </vstack>
            </hstack>
          </section>
        )}
      </form>
    </navigationstack>
  )
}

export function AddPlantFormForRoom({ rooms, defaultRoom, onAddPlant, onDismiss }) {
  const [selectedPlant, setSelectedPlant] = useState('monstera');
  const [selectedRoom, setSelectedRoom] = useState(defaultRoom || rooms[0] || '');
  const [customName, setCustomName] = useState('');
  const [customSpecies, setCustomSpecies] = useState('');
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isSpeciesFocused, setIsSpeciesFocused] = useState(false);

  const isCustom = selectedPlant === 'custom';
  const selectedPreset = PRESET_PLANTS.find(p => p.id === selectedPlant);

  const handleAdd = () => {
    const plant = isCustom
      ? {
          name: customName || 'My Plant',
          species: customSpecies || 'Unknown',
          room: selectedRoom,
          imageUrl: '',
          needsWater: true,
          lastWatered: 'Never',
        }
      : {
          name: selectedPreset.name,
          species: selectedPreset.species,
          room: selectedRoom,
          imageUrl: selectedPreset.imageUrl,
          needsWater: true,
          lastWatered: 'Never',
        };
    onAddPlant(plant);
    onDismiss();
  };

  return (
    <navigationstack>
      <form modifiers="navigationTitle('Add Plant').navigationBarTitleDisplayMode(.inline).toolbar(content: formToolbar)">
        <group template="formToolbar">
          <toolbaritem placement=".cancellationAction">
            <button onClick={onDismiss} modifiers="keyboardShortcut(.cancelAction)">
              <text>Cancel</text>
            </button>
          </toolbaritem>
          <toolbaritem placement=".confirmationAction">
            <button onClick={handleAdd} modifiers="keyboardShortcut(.defaultAction)">
              <text modifiers="fontWeight(.semibold)">Add</text>
            </button>
          </toolbaritem>
        </group>

        <section>
          <text template="header">Plant Type</text>
          <picker
            selection={selectedPlant}
            onChange={(e) => {
              const value = e.target.value;
              setSelectedPlant(value);
              // Auto-focus custom name field when custom is selected
              // Use setTimeout to wait for the custom section to render
              if (value === 'custom') {
                setTimeout(() => setIsNameFocused(true), 100);
              }
            }}
          >
            <text template="label">Plant</text>
            <group template="content">
              {PRESET_PLANTS.map(plant => (
                <text key={plant.id} tag={plant.id}>{plant.name}</text>
              ))}
            </group>
          </picker>
        </section>

        {isCustom && (
          <section>
            <text template="header">Custom Plant</text>
            <textfield
              text={customName}
              isFocused={isNameFocused.toString()}
              onIsFocusedChanged={(e) => setIsNameFocused(e.detail.value === true || e.detail.value === 'true')}
              onTextChanged={(e) => setCustomName(e.detail.value)}
              modifiers="submitLabel(.next).textInputAutocapitalization(.words).autocorrectionDisabled().focused($isFocused).focusable()"
            >
              <text>Name</text>
            </textfield>
            <textfield
              text={customSpecies}
              isFocused={isSpeciesFocused.toString()}
              onIsFocusedChanged={(e) => setIsSpeciesFocused(e.detail.value === true || e.detail.value === 'true')}
              onTextChanged={(e) => setCustomSpecies(e.detail.value)}
              onSubmitSpecies={() => handleAdd()}
              modifiers="submitLabel(.done).autocorrectionDisabled().onSubmit(action: submitSpecies).focused($isFocused).focusable()"
            >
              <text>Species</text>
            </textfield>
          </section>
        )}

        <section>
          <text template="header">Location</text>
          <picker
            selection={selectedRoom}
            onChange={(e) => setSelectedRoom(e.target.value)}
          >
            <text template="label">Room</text>
            <group template="content">
              {rooms.map(room => (
                <text key={room} tag={room}>{room}</text>
              ))}
            </group>
          </picker>
        </section>

        {!isCustom && selectedPreset && (
          <section>
            <text template="header">Preview</text>
            <hstack modifiers="padding(.vertical, 8)">
              <asyncimage url={selectedPreset.imageUrl}>
                <asyncimage image template="phase.success" modifiers="resizable().aspectRatio(contentMode: .fill).frame(width: 60, height: 60).clipShape(.rect(cornerRadius: 8))" />
              </asyncimage>
              <vstack alignment=".leading" spacing="4" modifiers="padding(.leading, 12)">
                <text modifiers="font(.headline)">{selectedPreset.name}</text>
                <text modifiers="font(.caption).foregroundStyle(.secondary)">{selectedPreset.species}</text>
              </vstack>
            </hstack>
          </section>
        )}
      </form>
    </navigationstack>
  )
}
