import { useState } from 'react'

export default function AddRoomForm({ onAddRoom }) {
  const [roomName, setRoomName] = useState('');
  const [focusedField, setFocusedField] = useState('name'); // Start with name focused

  const dismissSheet = () => {
    const sheetHost = document.querySelector('button[showAddRoom]');
    if (sheetHost) {
      sheetHost.setAttribute('showAddRoom', 'false');
    }
  };

  const handleAdd = () => {
    if (roomName.trim()) {
      onAddRoom(roomName.trim());
    }
    dismissSheet();
  };

  return (
    <navigationstack>
      <form
        focusedField={focusedField}
        onFocusedFieldChanged={(e) => setFocusedField(e.detail.value)}
        modifiers="navigationTitle('Add Room').navigationBarTitleDisplayMode(.inline).toolbar(content: formToolbar).focusScope(roomForm).defaultFocus($focusedField, 'name', in: roomForm)"
      >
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
          <text template="header">Room Details</text>
          <textfield
            text={roomName}
            onTextChanged={(e) => setRoomName(e.detail.value)}
            onSubmitName={() => handleAdd()}
            modifiers="submitLabel(.done).textInputAutocapitalization(.words).autocorrectionDisabled().onSubmit(action: submitName).focused($focusedField, equals: 'name').focusable()"
          >
            <text>Name</text>
          </textfield>
        </section>
      </form>
    </navigationstack>
  )
}
