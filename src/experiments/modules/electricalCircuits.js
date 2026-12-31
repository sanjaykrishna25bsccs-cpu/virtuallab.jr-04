export const electricalCircuits = {
  id: 'electrical-circuits',
  title: 'Electrical Circuits',
  category: 'Physics',
  level: 'Beginner',
  summary: 'Connect batteries, wires, switches, and bulbs to discover how closed circuits power lights.',
  status: 'Ready',
  objective: 'Build a complete circuit path and compare series versus parallel bulb brightness.',
  aim: 'To understand how a closed electrical circuit allows current to flow from a battery to light a bulb.',
  materials: ['9V Battery (virtual)', 'Insulated copper wires', 'Switch', 'Light bulb & holder', 'Optional resistor'],
  procedure: [
    'Place the battery, bulb, and switch on the virtual workbench.',
    'Ensure the battery, wires, and bulb are all connected in a single loop.',
    'Close the switch to complete the circuit and observe the bulb lighting up.',
    'Adjust the voltage slider (3V–12V) and switch between Series, Parallel, and Resistor modes.'
  ],
  steps: [
    'Place a battery source and a light bulb on the virtual workbench.',
    'Connect the positive and negative terminals using insulated wires to close the loop.',
    'Toggle the switch to observe current flow and record what breaks or completes the circuit.'
  ],
  observations: [
    'The bulb remains OFF whenever the switch is open or any component is disconnected.',
    'When the circuit is closed, current flows and the bulb glows brighter at higher voltages.',
    'Adding a resistor lowers current flow and dims the bulb.'
  ],
  result: 'Electrical current only flows through a complete, unbroken (closed) loop, and current increases with voltage or decreases with resistance.',
  safety: [
    'Never experiment with wall outlets or mains electricity.',
    'In real life, disconnect batteries if wires or bulbs feel warm.',
    'Always work with low-voltage kits under adult supervision.'
  ]
};
