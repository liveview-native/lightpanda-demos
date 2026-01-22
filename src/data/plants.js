export const PLANT_TOKENS = [
  { id: 'monstera', name: 'Monstera' },
  { id: 'snake-plant', name: 'Snake Plant' },
  { id: 'pothos', name: 'Pothos' },
  { id: 'fiddle-leaf', name: 'Fiddle Leaf Fig' },
  { id: 'cactus', name: 'Cactus' },
  { id: 'orchid', name: 'Orchid' },
  { id: 'peace-lily', name: 'Peace Lily' },
  { id: 'spider-plant', name: 'Spider Plant' },
  { id: 'rubber-plant', name: 'Rubber Plant' },
  { id: 'aloe-vera', name: 'Aloe Vera' },
];

export const PRESET_PLANTS = [
  { id: 'monstera', name: 'Monstera', species: 'Monstera deliciosa', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Monstera_deliciosa2.jpg/250px-Monstera_deliciosa2.jpg' },
  { id: 'snake-plant', name: 'Snake Plant', species: 'Dracaena trifasciata', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/250px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg' },
  { id: 'pothos', name: 'Pothos', species: 'Epipremnum aureum', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Money_Plant_%28Epipremnum_aureum%29_4.jpg/250px-Money_Plant_%28Epipremnum_aureum%29_4.jpg' },
  { id: 'fiddle-leaf', name: 'Fiddle Leaf Fig', species: 'Ficus lyrata', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Starr_031108-0130_Ficus_lyrata.jpg/250px-Starr_031108-0130_Ficus_lyrata.jpg' },
  { id: 'cactus', name: 'Cactus', species: 'Opuntia microdasys', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Opuntia_microdasys_3.jpg/250px-Opuntia_microdasys_3.jpg' },
  { id: 'orchid', name: 'Orchid', species: 'Phalaenopsis amabilis', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Phalaenopsis_amabilis_Orchi_198.jpg/250px-Phalaenopsis_amabilis_Orchi_198.jpg' },
  { id: 'peace-lily', name: 'Peace Lily', species: 'Spathiphyllum', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/250px-Spathiphyllum_cochlearispathum_RTBG.jpg' },
  { id: 'spider-plant', name: 'Spider Plant', species: 'Chlorophytum comosum', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Hierbabuena_0611_Revised.jpg/250px-Hierbabuena_0611_Revised.jpg' },
  { id: 'rubber-plant', name: 'Rubber Plant', species: 'Ficus elastica', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Ficus_elastica_leaves_02.JPG/250px-Ficus_elastica_leaves_02.JPG' },
  { id: 'aloe-vera', name: 'Aloe Vera', species: 'Aloe vera', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/330px-Aloe_vera_flower_inset.png' },
  { id: 'custom', name: 'Custom', species: '', imageUrl: '' },
];

export const INITIAL_ROOMS = ['Living Room', 'Office', 'Bedroom', 'Kitchen', 'Bathroom', 'Sunroom'];

export const INITIAL_PLANTS = [
  {
    id: 1,
    name: 'Monstera',
    species: 'Monstera deliciosa',
    room: 'Living Room',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Monstera_deliciosa2.jpg/250px-Monstera_deliciosa2.jpg'
  },
  {
    id: 2,
    name: 'Snake Plant',
    species: 'Sansevieria trifasciata',
    room: 'Office',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/220px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg'
  },
  {
    id: 3,
    name: 'Pothos',
    species: 'Epipremnum aureum',
    room: 'Bedroom',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Epipremnum_aureum_31082012.jpg/220px-Epipremnum_aureum_31082012.jpg'
  },
  {
    id: 4,
    name: 'Fiddle Leaf Fig',
    species: 'Ficus lyrata',
    room: 'Living Room',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Starr_031108-0130_Ficus_lyrata.jpg/250px-Starr_031108-0130_Ficus_lyrata.jpg'
  },
  {
    id: 5,
    name: 'Cactus',
    species: 'Opuntia microdasys',
    room: 'Office',
    lastWatered: 'Never',
    needsWater: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Opuntia_microdasys_3.jpg/250px-Opuntia_microdasys_3.jpg'
  },
  {
    id: 6,
    name: 'Peace Lily',
    species: 'Spathiphyllum wallisii',
    room: 'Bedroom',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/220px-Spathiphyllum_cochlearispathum_RTBG.jpg'
  },
  {
    id: 7,
    name: 'Rubber Plant',
    species: 'Ficus elastica',
    room: 'Living Room',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Ficus_elastica_leaves.jpg/220px-Ficus_elastica_leaves.jpg'
  },
  {
    id: 8,
    name: 'Spider Plant',
    species: 'Chlorophytum comosum',
    room: 'Kitchen',
    lastWatered: 'Never',
    needsWater: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Chlorophytum_comosum_%27Vittatum%27_kz02.jpg/220px-Chlorophytum_comosum_%27Vittatum%27_kz02.jpg'
  },
  {
    id: 9,
    name: 'Aloe Vera',
    species: 'Aloe barbadensis',
    room: 'Bathroom',
    lastWatered: 'Never',
    needsWater: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inridge.jpg/220px-Aloe_vera_flower_inridge.jpg'
  },
  {
    id: 10,
    name: 'ZZ Plant',
    species: 'Zamioculcas zamiifolia',
    room: 'Office',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Zamioculcas_zamiifolia_1.jpg/220px-Zamioculcas_zamiifolia_1.jpg'
  },
  {
    id: 11,
    name: 'Boston Fern',
    species: 'Nephrolepis exaltata',
    room: 'Bathroom',
    lastWatered: 'Never',
    needsWater: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Nephrolepis_exaltata_in_a_garden.jpg/220px-Nephrolepis_exaltata_in_a_garden.jpg'
  },
  {
    id: 12,
    name: 'Philodendron',
    species: 'Philodendron hederaceum',
    room: 'Kitchen',
    lastWatered: 'Never',
    needsWater: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Philodendron_hederaceum_var._oxycardium.jpg/220px-Philodendron_hederaceum_var._oxycardium.jpg'
  }
];
