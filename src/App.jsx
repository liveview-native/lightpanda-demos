import { useState, useRef } from 'react'
import { PLANT_TOKENS, INITIAL_PLANTS, INITIAL_ROOMS } from './data/plants'
import PlantCard from './components/PlantCard'
import RoomDetailView from './components/RoomDetailView'
import AddPlantForm from './components/AddPlantForm'
import AddRoomForm from './components/AddRoomForm'

export default function App() {
  const [showAddPlant, setShowAddPlant] = useState(false)
  const [showAddRoom, setShowAddRoom] = useState(false)
  const [selectedTab, setSelectedTab] = useState('plants')
  const [plantSearchText, setPlantSearchText] = useState('')
  const [plantSearchTokens, setPlantSearchTokens] = useState([])
  const plantSearchTokensRef = useRef([])
  const [suggestedPlantTokens] = useState(PLANT_TOKENS.map(t => ({ id: t.id, label: t.name })))
  const [roomSearchText, setRoomSearchText] = useState('')
  const [selectedPlantId, setSelectedPlantId] = useState(null)

  const [rooms, setRooms] = useState(INITIAL_ROOMS)
  const [plants, setPlants] = useState(INITIAL_PLANTS)

  const handleAddRoom = (roomName) => {
    if (roomName && !rooms.includes(roomName)) {
      setRooms([...rooms, roomName])
    }
  }

  const handleAddPlant = (plant) => {
    setPlants([...plants, { ...plant, id: Date.now() }])
  }

  const handleWaterPlant = (plantId) => {
    setPlants(plants.map(p =>
      p.id === plantId
        ? { ...p, needsWater: !p.needsWater, lastWatered: p.needsWater ? 'Just now' : p.lastWatered }
        : p
    ))
  }

  const handleDeletePlant = (plantId) => {
    setPlants(plants.filter(p => p.id !== plantId))
  }

  const handleDeleteRoom = (roomName) => {
    setRooms(rooms.filter(r => r !== roomName))
    setPlants(plants.filter(p => p.room !== roomName))
  }

  const handleSelectPlant = (plantId) => {
    console.log('handleSelectPlant called with:', plantId, 'current selected:', selectedPlantId);
    if (selectedPlantId === null) {
      // No plant selected, select this one
      console.log('Selecting plant:', plantId);
      setSelectedPlantId(plantId);
    } else if (selectedPlantId === plantId) {
      // Same plant tapped, deselect
      setSelectedPlantId(null);
    } else {
      // Different plant tapped, swap positions
      const selectedIndex = plants.findIndex(p => p.id === selectedPlantId);
      const targetIndex = plants.findIndex(p => p.id === plantId);

      if (selectedIndex !== -1 && targetIndex !== -1) {
        const newPlants = [...plants];
        const [selectedPlant] = newPlants.splice(selectedIndex, 1);
        newPlants.splice(targetIndex, 0, selectedPlant);
        setPlants(newPlants);
      }
      setSelectedPlantId(null);
    }
  }

  const filteredPlants = plants.filter(plant => {
    const matchesText = plantSearchText === '' ||
      plant.name.toLowerCase().includes(plantSearchText.toLowerCase()) ||
      plant.species.toLowerCase().includes(plantSearchText.toLowerCase()) ||
      plant.room.toLowerCase().includes(plantSearchText.toLowerCase());

    const matchesTokens = plantSearchTokens.length === 0 ||
      plantSearchTokens.some(token =>
        plant.name.toLowerCase().includes(token.label.toLowerCase())
      );

    return matchesText && matchesTokens;
  });

  const filteredRooms = rooms.filter(room =>
    roomSearchText === '' || room.toLowerCase().includes(roomSearchText.toLowerCase())
  );

  return (
    <tabview
      selection={selectedTab}
      onChange={(e) => setSelectedTab(e.detail.value)}
      modifiers="tint(.green)"
    >
      <tab title="Plants" systemImage="leaf" value="plants">
        <navigationstack>
          <scrollview
            searchText={plantSearchText}
            searchTokens={JSON.stringify(plantSearchTokensRef.current.length > 0 ? plantSearchTokensRef.current : plantSearchTokens)}
            suggestedTokens={JSON.stringify(suggestedPlantTokens)}
            onSearchTextChanged={(e) => setPlantSearchText(e.detail.value)}
            onSearchTokensChanged={(e) => {
              const value = e.detail.value;
              if (Array.isArray(value)) {
                plantSearchTokensRef.current = value;
                setPlantSearchTokens(value);
              }
            }}
            onRefreshPlants={() => {
              console.log('Refreshing plants...');
            }}
            modifiers=".scrollTargetBehavior(.paging).background(.background).navigationTitle('My Plants').toolbar(content: plantsToolbar).searchable(text: $searchText, tokens: $searchTokens, suggestedTokens: $suggestedTokens, token: plantToken, placement: .navigationBarDrawer(displayMode: .always)).refreshable(action: refreshPlants)"
          >
            <group template="plantsToolbar">
              <toolbaritem placement=".primaryAction">
                <button
                  showAddPlant={showAddPlant.toString()}
                  modifiers="sheet(isPresented: $showAddPlant, content: addPlantSheet)"
                  onShowAddPlantChanged={(e) => setShowAddPlant(e.detail.value)}
                  onClick={() => setShowAddPlant(true)}
                >
                  <image systemName="plus" />
                  <group template="addPlantSheet">
                    <AddPlantForm rooms={rooms} onAddPlant={handleAddPlant} />
                  </group>
                </button>
              </toolbaritem>
            </group>
            <text template="plantToken">Token</text>
            <vstack alignment=".leading" spacing="20" modifiers="padding()">
              <lazyvgrid
                columns={JSON.stringify([{ size: { flexible: {} } }, { size: { flexible: {} } }])}
                spacing="16"
                modifiers="frame(maxWidth: .infinity)"
              >
                {filteredPlants.map(plant => (
                  <PlantCard key={plant.id} plant={plant} onWater={handleWaterPlant} onDelete={handleDeletePlant} selectedPlantId={selectedPlantId} onSelect={handleSelectPlant} />
                ))}
              </lazyvgrid>
            </vstack>
          </scrollview>
        </navigationstack>
      </tab>

      <tab title="Rooms" systemImage="door.left.hand.open" value="rooms">
        <navigationstack>
          <list
            searchText={roomSearchText}
            onSearchTextChanged={(e) => setRoomSearchText(e.detail.value)}
            onRefreshRooms={() => {
              console.log('Refreshing rooms...');
            }}
            modifiers="navigationTitle('Rooms').toolbar(content: roomsToolbar).searchable(text: $searchText, placement: .navigationBarDrawer(displayMode: .always)).refreshable(action: refreshRooms)"
          >
            <group template="roomsToolbar">
              <toolbaritem placement=".primaryAction">
                <button
                  showAddRoom={showAddRoom.toString()}
                  modifiers="sheet(isPresented: $showAddRoom, content: addRoomSheet)"
                  onShowAddRoomChanged={(e) => setShowAddRoom(e.detail.value)}
                  onClick={() => setShowAddRoom(true)}
                >
                  <image systemName="plus" />
                  <group template="addRoomSheet">
                    <AddRoomForm onAddRoom={handleAddRoom} />
                  </group>
                </button>
              </toolbaritem>
            </group>
            {filteredRooms.map(room => (
              <navigationlink key={room} modifiers="swipeActions(content: deleteAction)">
                <label template="label" systemImage="door.left.hand.open">{room}</label>
                <group template="destination">
                  <RoomDetailView room={room} plants={plants.filter(p => p.room === room)} onWater={handleWaterPlant} onDelete={handleDeletePlant} onAddPlant={handleAddPlant} selectedPlantId={selectedPlantId} onSelectPlant={handleSelectPlant} allRooms={rooms} defaultRoom={room} />
                </group>
                <button template="deleteAction" role=".destructive" onClick={() => handleDeleteRoom(room)} modifiers="tint(.red)">
                  <label systemImage="trash">Delete</label>
                </button>
              </navigationlink>
            ))}
          </list>
        </navigationstack>
      </tab>
    </tabview>
  )
}
