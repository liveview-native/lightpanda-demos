# AGENTS.md

## VML Document Structure

A valid VML document follows this basic structure:

```html
<!doctype vml+swiftui>
<vml>
  <head></head>
  <body>
    <!-- Your views go here -->
  </body>
</vml>
```

### Required Elements
- **`<!doctype vml+swiftui>`** - Document type declaration (must be first line)
- **`<vml>`** - Root element that wraps the entire document
- **`<head>`** - Metadata section (can be empty)
- **`<body>`** - Contains the view hierarchy

### Example
```html
<!doctype vml+swiftui>
<vml>
  <head></head>
  <body>
    <vstack spacing="16" modifiers="padding()">
      <text modifiers="font(.largeTitle)">Welcome</text>
      <text>This is a VML document.</text>
    </vstack>
  </body>
</vml>
```

## LightpandaRenderer Markup

### View Names
- Use **lowercase** view names in templates: `<vstack>`, `<text>`, `<button>`, etc.

### Attributes vs Modifiers

There are two ways to configure views: **attributes** and **modifiers**. They serve different purposes:

#### Attributes
- Set directly on the element as HTML-style attributes
- Used for **view initializer parameters** (values passed when creating the view)
- Examples: `spacing`, `alignment`, `url`, `systemName`, `value`, `selection`

```html
<!-- Attributes configure the view's initializer -->
<vstack spacing="0" alignment=".leading">
    <slider value={50} lowerBound="0" upperBound="100" />
    <image systemName="star.fill" />
    <asyncimage url="https://example.com/image.jpg" />
</vstack>
```

#### Modifiers
- Applied via the `modifiers` attribute with chained SwiftUI modifier syntax
- Used for **view modifiers** that transform or style the view after creation
- Examples: `frame()`, `padding()`, `foregroundStyle()`, `font()`, `opacity()`

```html
<!-- Modifiers transform/style the view -->
<text modifiers='font(.largeTitle).bold().foregroundStyle(.secondary).padding()'>
    Hello World
</text>

<rectangle modifiers="frame(width: 100, height: 100).foregroundStyle(.blue).cornerRadius(8)" />
```

#### Key Distinction
- **Attributes** = SwiftUI view initializer parameters (how the view is created)
- **Modifiers** = SwiftUI view modifiers (how the view is styled/transformed)

```html
<!-- spacing is an ATTRIBUTE (VStack initializer parameter) -->
<!-- padding() is a MODIFIER (applied after view creation) -->
<vstack spacing="8" modifiers="padding().background(.gray)">
    <text>Item 1</text>
    <text>Item 2</text>
</vstack>
```

#### Incorrect Usage
```html
<!-- WRONG: Don't use modifiers as attributes -->
<text font="largeTitle" fontWeight="bold" foregroundStyle="secondary">
    Hello World
</text>

<!-- WRONG: Don't put initializer params in modifiers -->
<vstack modifiers="spacing(8)">
    ...
</vstack>
```

### Templates
- Use `template` attribute to specify named content slots: `<text template="label">Label</text>`
- **View builder modifiers** (like `mask`, `background`, `overlay`, etc.) that accept a closure/block require child elements with a matching `template` attribute
- The modifier takes a template name as its argument, and the child element uses that same name in its `template` attribute

```html
<!-- CORRECT: Use template children for view builder modifiers -->
<color name="#FF6B6B" modifiers="frame(width: 80, height: 80).mask(myMask)">
    <circle template="myMask" />
</color>

<text modifiers="background(content: myBg)">
    Hello
    <color name=".blue" template="myBg" modifiers="opacity(0.3)" />
</text>

<!-- WRONG: Don't use SwiftUI closure syntax in modifiers string -->
<color name="#FF6B6B" modifiers="frame(width: 80, height: 80).mask { Circle() }" />

<!-- WRONG: Don't use empty parentheses or mismatched template names -->
<color name="#FF6B6B" modifiers="mask()">
    <circle template="modifier.mask" />
</color>
```

### Bindings
- Use `$identifier` syntax in modifiers for values that can change (two-way binding)
- The binding reads from an attribute with the same name (without the `$`)
- When the value changes, a `{attributeName}Changed` event is dispatched

```html
<!-- $showAlert creates a binding to the showAlert attribute -->
<button modifiers="alert(isPresented: $showAlert)">
    Show Alert
</button>
```

#### Event Handling
```javascript
// Listen for changes to the bound value
element.addEventListener("showAlertChanged", (event) => {
    console.log("New value:", event.detail.value);
});
```

#### Common Use Cases
- `alert(isPresented: $showAlert)` - Alert presentation state
- `sheet(isPresented: $showSheet)` - Sheet presentation state
- `fullScreenCover(isPresented: $showCover)` - Full screen cover state
- `popover(isPresented: $showPopover)` - Popover presentation state

#### Alert Example with Templates
Alerts use templates for both `actions` and `message` parameters:

```html
<!-- CORRECT: Use template children for alert actions and message -->
<button showAlert="false" modifiers="alert('Delete?', isPresented: $showAlert, actions: alertActions, message: alertMessage)">
    <text>Show Alert</text>
    <group template="alertActions">
        <button role=".destructive">
            <text>Delete</text>
        </button>
        <button role=".cancel">
            <text>Cancel</text>
        </button>
    </group>
    <text template="alertMessage">This action cannot be undone.</text>
</button>

<!-- WRONG: Don't use SwiftUI closure syntax inline -->
<button modifiers="alert('Delete?', isPresented: $showAlert, actions: { Button('Delete') { } })">
    ...
</button>
```

### LazyVGrid

Use `<lazyvgrid>` to create grid layouts. The `columns` attribute defines the grid structure and must be a **JSON-stringified array** of grid item objects.

#### Grid Item Types
- **`fixed`** - Fixed width column: `{ size: { fixed: 100 } }`
- **`flexible`** - Fills available space: `{ size: { flexible: {} } }` or `{ size: { flexible: { minimum: 50, maximum: 200 } } }`
- **`adaptive`** - Creates as many columns as fit: `{ size: { adaptive: { minimum: 100 } } }`

#### Example: Two-column flexible grid
```jsx
<lazyvgrid 
  columns={JSON.stringify([
    { size: { flexible: {} } }, 
    { size: { flexible: {} } }
  ])} 
  spacing="16"
>
  <text>Item 1</text>
  <text>Item 2</text>
  <text>Item 3</text>
  <text>Item 4</text>
</lazyvgrid>
```

#### Example: Mixed column types
```jsx
<lazyvgrid 
  columns={JSON.stringify([
    { size: { fixed: 100 } },
    { size: { flexible: {} } },
    { size: { adaptive: { minimum: 50 } } }
  ])}
>
  ...
</lazyvgrid>
```

#### Attributes
- **`columns`** - JSON-stringified array of grid items (required)
- **`spacing`** - Spacing between rows
- **`alignment`** - Horizontal alignment: `"leading"`, `"center"`, `"trailing"`

### AsyncImage
- Use child elements with `template="phase.success"` or `template="phase.failure"` to customize rendering
- For the success phase, use `<asyncimage image template="phase.success">` (note: `asyncimage` element with `image` boolean attribute)
- For the error phase, use `<asyncimage error template="phase.failure">` (note: `asyncimage` element with `error` boolean attribute)
- Apply image modifiers (like `resizable()`, `aspectRatio()`) to the success phase element

```html
<asyncimage url="https://example.com/image.jpg">
    <asyncimage image template="phase.success" modifiers="resizable().aspectRatio(contentMode: .fit).frame(width: 100, height: 100)" />
    <asyncimage error template="phase.failure" />
</asyncimage>
```

### Section

Use `<section>` to group elements in containers like `<list>`, `<form>`, and `<picker>`.

- Content goes directly inside the section (no template attribute needed for content)
- Use `template="header"` for section headers
- Use `template="footer"` for section footers

```html
<!-- Basic section with header -->
<section>
    <text template="header">Group Title</text>
    <text>Item 1</text>
    <text>Item 2</text>
</section>

<!-- Section with header and footer -->
<section>
    <text template="header">Settings</text>
    <toggle>Enable notifications</toggle>
    <toggle>Dark mode</toggle>
    <text template="footer">These settings sync across devices.</text>
</section>
```

#### Collapsible Sections (macOS sidebar)
On macOS with `ListStyle/sidebar`, sections can be collapsible using the `isExpanded` attribute:

```html
<section isExpanded={isExpanded} onIsExpandedChanged={(e) => setIsExpanded(e.detail.value)}>
    <text template="header">Collapsible Group</text>
    <text>Item 1</text>
    <text>Item 2</text>
</section>
```

### Animation

Use the `animation(_, value:)` modifier to animate changes when an attribute value changes. The `value` parameter takes an **attribute name** (not the value itself), and the element must have that attribute defined.

#### Syntax
```jsx
<element 
  myAttribute={someValue} 
  modifiers="animation(.smooth, value: myAttribute)"
/>
```

#### Example: Animated state change
```jsx
<vstack 
  isActive={isActive.toString()} 
  modifiers="opacity(isActive ? 1 : 0.5).animation(.smooth, value: isActive)"
>
  <text>Content</text>
</vstack>
```

#### Example: Animated glass effect tint
```jsx
<vstack 
  needsWater={plant.needsWater.toString()}
  modifiers={`glassEffect(${plant.needsWater ? '.regular.tint(.blue)' : '.regular'}).animation(.smooth, value: needsWater)`}
>
  <text>Plant Card</text>
</vstack>
```

#### Animation Types
- `.smooth` - Smooth spring animation
- `.bouncy` - Bouncy spring animation
- `.easeIn` - Ease in timing
- `.easeOut` - Ease out timing
- `.easeInOut` - Ease in and out timing
- `.linear` - Linear timing

#### Incorrect Usage
```jsx
<!-- WRONG: Don't pass the value directly -->
<vstack modifiers={`animation(.smooth, value: ${someValue})`}>

<!-- WRONG: Don't forget to add the attribute to the element -->
<vstack modifiers="animation(.smooth, value: myValue)">
  <!-- Missing myValue attribute! -->
</vstack>
```

### SwipeActions

Use the `swipeActions` modifier to add swipe-to-reveal actions on list rows.

#### Syntax
```jsx
<element modifiers="swipeActions(content: actionTemplate)">
  <button template="actionTemplate" role=".destructive" onClick={handleDelete}>
    <label systemImage="trash">Delete</label>
  </button>
  {/* Main content */}
</element>
```

#### Parameters
- **`content`** (required) - Template name for the action buttons
- **`edge`** (optional) - `.leading` or `.trailing` (default: `.trailing`)
- **`allowsFullSwipe`** (optional) - Whether full swipe triggers the first action (default: `true`)

#### Example: Delete action on list row
```jsx
<list>
  {items.map(item => (
    <text key={item.id} modifiers="swipeActions(content: deleteAction)">
      {item.name}
      <button template="deleteAction" role=".destructive" onClick={() => handleDelete(item.id)}>
        <label systemImage="trash">Delete</label>
      </button>
    </text>
  ))}
</list>
```

#### Example: Leading and trailing actions
```jsx
<navigationlink modifiers="swipeActions(edge: .trailing, content: trailingActions).swipeActions(edge: .leading, content: leadingActions)">
  <text>Item</text>
  <button template="trailingActions" role=".destructive" onClick={handleDelete}>
    <label systemImage="trash">Delete</label>
  </button>
  <button template="leadingActions" onClick={handlePin}>
    <label systemImage="pin">Pin</label>
  </button>
</navigationlink>
```

### Searchable

Use the `searchable` modifier to add search functionality to views. Supports text search, tokens for filtering, and placement options.

#### Basic Search
```jsx
<scrollview 
  searchText={searchText}
  onSearchTextChanged={(e) => setSearchText(e.detail.value)}
  modifiers="searchable(text: $searchText)"
>
  {/* Content */}
</scrollview>
```

#### With Prompt
```jsx
<list 
  searchText={searchText}
  onSearchTextChanged={(e) => setSearchText(e.detail.value)}
  modifiers="searchable(text: $searchText, prompt: 'Search items...')"
>
  {/* Content */}
</list>
```

#### With Tokens
Tokens allow filtering by categories. Each token must have `id` and `label` properties.

```jsx
const SUGGESTED_TOKENS = [
  { id: 'fruit', label: 'Fruit' },
  { id: 'vegetable', label: 'Vegetable' },
];

<scrollview 
  searchText={searchText}
  searchTokens={JSON.stringify(selectedTokens)}
  suggestedTokens={JSON.stringify(SUGGESTED_TOKENS.map(t => ({ id: t.id, label: t.label })))}
  onSearchTextChanged={(e) => setSearchText(e.detail.value)}
  onSearchTokensChanged={(e) => {
    const value = e.detail.value;
    if (Array.isArray(value) && value.length > 0) {
      setSelectedTokens(value);
    }
  }}
  modifiers="searchable(text: $searchText, tokens: $searchTokens, suggestedTokens: $suggestedTokens, token: tokenTemplate)"
>
  <text template="tokenTemplate" tag="token">{selectedTokens.map(t => t.label).join(', ')}</text>
  {/* Content */}
</scrollview>
```

#### Token Format
Tokens are JSON arrays where each token has:
- **`id`** - Unique identifier for the token
- **`label`** - Display text for the token

```json
[
  { "id": "category1", "label": "Category 1" },
  { "id": "category2", "label": "Category 2" }
]
```

#### Placement Options
- `.automatic` - Default placement
- `.toolbar` - In the toolbar (iOS/macOS)
- `.sidebar` - In the sidebar (iOS/macOS)
- `.navigationBarDrawer` - Below navigation bar (iOS)

```jsx
modifiers="searchable(text: $searchText, placement: .sidebar)"
```

### Refreshable

Use the `refreshable` modifier to add pull-to-refresh functionality to scrollable views. The modifier takes an `action` parameter that specifies the event name to trigger when the user pulls to refresh.

#### Syntax
```jsx
<scrollview
  onMyRefreshAction={() => {
    // Handle refresh logic here
    console.log('Refreshing...');
  }}
  modifiers="refreshable(action: myRefreshAction)"
>
  {/* Content */}
</scrollview>
```

#### Parameters
- **`action`** (required) - The event name that will be triggered when refresh is initiated

#### Event Handling
When the user pulls to refresh, an event with the specified action name is dispatched. Use the `on{ActionName}` prop (camelCase) to handle it:

```jsx
// The modifier specifies the action name
modifiers="refreshable(action: refreshPlants)"

// Handle the event with on{ActionName} prop
onRefreshPlants={() => {
  // Fetch new data, update state, etc.
  fetchPlants().then(data => setPlants(data));
}}
```

#### Example: Pull-to-refresh on a list
```jsx
<list
  onRefreshItems={() => {
    console.log('Refreshing items...');
    loadItems();
  }}
  modifiers="refreshable(action: refreshItems)"
>
  {items.map(item => (
    <text key={item.id}>{item.name}</text>
  ))}
</list>
```

#### Example: Pull-to-refresh on a scrollview
```jsx
<scrollview
  onRefreshContent={() => {
    setIsLoading(true);
    fetchData().finally(() => setIsLoading(false));
  }}
  modifiers="refreshable(action: refreshContent)"
>
  <vstack>
    {data.map(item => (
      <text key={item.id}>{item.name}</text>
    ))}
  </vstack>
</scrollview>
```

#### Incorrect Usage
```jsx
<!-- WRONG: Don't use template children for refreshable -->
<scrollview modifiers="refreshable(action: refresh)">
  <group template="refresh" />
  ...
</scrollview>

<!-- WRONG: Don't forget the event handler -->
<scrollview modifiers="refreshable(action: refreshData)">
  <!-- Missing onRefreshData handler! -->
  ...
</scrollview>
```

### onTapGesture

Use the `onTapGesture` modifier to add tap gesture recognition to any view. The modifier takes an `action` parameter that specifies the event name to trigger when the view is tapped.

#### Syntax
```jsx
<vstack
  onMyTapAction={() => {
    // Handle tap here
    console.log('View was tapped!');
  }}
  modifiers="onTapGesture(perform: myTapAction)"
>
  {/* Content */}
</vstack>
```

#### Parameters
- **`perform`** (required) - The event name that will be triggered when the view is tapped
- **`count`** (optional) - Number of taps required (e.g., `count: 2` for double-tap)

#### Event Handling
When the user taps the view, an event with the specified name is dispatched. Use the `on{PerformName}` prop (camelCase) to handle it:

```jsx
// The modifier specifies the perform name
modifiers="onTapGesture(perform: selectItem)"

// Handle the event with on{PerformName} prop
onSelectItem={() => {
  setSelected(true);
}}
```

#### Example: Tap to select
```jsx
<hstack
  onSelectCard={() => setIsSelected(!isSelected)}
  modifiers="padding().background(.blue.opacity(0.1)).onTapGesture(perform: selectCard)"
>
  <text>Tap to select</text>
  {isSelected && <image systemName="checkmark.circle.fill" />}
</hstack>
```

#### Example: Double-tap gesture
```jsx
<image
  systemName="heart"
  onDoubleTapHeart={() => setLiked(true)}
  modifiers="font(.largeTitle).onTapGesture(count: 2, action: doubleTapHeart)"
/>
```

#### When to Use onTapGesture vs Button
- Use `<button>` for standard interactive controls with built-in styling and accessibility
- Use `onTapGesture` when you need tap recognition on non-button elements (images, custom views, etc.)

### TabView

Use `<tabview>` with `<tab>` children for tab-based navigation. Each tab must have `title`, `systemImage`, and `value` attributes.

#### Attributes
- **`<tabview>`**
  - `selection` - The currently selected tab value
  - `onChange` - Event fired when tab selection changes (use `e.detail.value` to get new selection)
- **`<tab>`**
  - `title` - The tab's display title
  - `systemImage` - SF Symbol name for the tab icon
  - `value` - Unique identifier for the tab (used with `selection`)

#### Example: Basic TabView
```jsx
<tabview
  selection={selectedTab}
  onChange={(e) => setSelectedTab(e.detail.value)}
>
  <tab title="Home" systemImage="house" value="home">
    <text>Home Content</text>
  </tab>
  <tab title="Settings" systemImage="gear" value="settings">
    <text>Settings Content</text>
  </tab>
</tabview>
```

#### Example: TabView with NavigationStack
```jsx
<tabview
  selection={selectedTab}
  onChange={(e) => setSelectedTab(e.detail.value)}
>
  <tab title="Plants" systemImage="leaf" value="plants">
    <navigationstack>
      <scrollview modifiers="navigationTitle('My Plants')">
        <text>Plant list here</text>
      </scrollview>
    </navigationstack>
  </tab>
  <tab title="Rooms" systemImage="door.left.hand.open" value="rooms">
    <navigationstack>
      <scrollview modifiers="navigationTitle('Rooms')">
        <text>Room list here</text>
      </scrollview>
    </navigationstack>
  </tab>
</tabview>
```

#### Incorrect Usage
```html
<!-- WRONG: Don't use tabItem modifier, use <tab> elements instead -->
<tabview>
  <navigationstack modifiers="tabItem(myTab)">
    <label template="myTab" systemImage="star">Tab</label>
    ...
  </navigationstack>
</tabview>

<!-- WRONG: Don't forget required attributes on <tab> -->
<tab>
  <text>Content</text>
</tab>
```

## Native SwiftUI UI Elements

VML supports native SwiftUI UI elements using lowercase tag names. Here's an overview of commonly used elements:

### Layout Elements
- **`<vstack>`** - Vertical stack layout. Attributes: `spacing`, `alignment`
- **`<hstack>`** - Horizontal stack layout. Attributes: `spacing`, `alignment`
- **`<zstack>`** - Overlay/depth stack layout. Attributes: `alignment`
- **`<spacer>`** - Flexible space that expands to fill available room
- **`<divider>`** - Visual separator line
- **`<group>`** - Groups elements without affecting layout (useful for templates)
- **`<lazyvgrid>`** - Lazy vertical grid layout. Attributes: `columns` (JSON), `spacing`
- **`<lazyhgrid>`** - Lazy horizontal grid layout. Attributes: `rows` (JSON), `spacing`

### Container Elements
- **`<list>`** - Scrollable list of items
- **`<form>`** - Form container with grouped styling (like iOS Settings)
- **`<scrollview>`** - Scrollable content area
- **`<navigationstack>`** - Navigation container for push/pop navigation
- **`<section>`** - Groups elements within lists/forms (see Section documentation above)

### Text & Labels
- **`<text>`** - Display text content
- **`<label>`** - Text with an icon. Attributes: `systemImage`
- **`<textfield>`** - Single-line text input. Use `<text>` child as the label. Attributes: `text`
- **`<texteditor>`** - Multi-line text input

### Buttons & Controls
- **`<button>`** - Tappable button. Attributes: `role`
- **`<toggle>`** - On/off switch. Attributes: `isOn`
- **`<slider>`** - Value slider. Attributes: `value`, `lowerBound`, `upperBound`
- **`<stepper>`** - Increment/decrement control. Attributes: `value`
- **`<picker>`** - Selection from options. Attributes: `selection`
- **`<datepicker>`** - Date selection. Attributes: `selection`

### Images & Media
- **`<image>`** - Display images. Attributes: `systemName` (for SF Symbols), `name` (for assets)
- **`<asyncimage>`** - Load images from URL. Attributes: `url`

### Shapes
- **`<rectangle>`** - Rectangle shape
- **`<roundedrectangle>`** - Rounded rectangle. Attributes: `cornerRadius`
- **`<circle>`** - Circle shape
- **`<ellipse>`** - Ellipse shape
- **`<capsule>`** - Capsule/pill shape

### Colors
- **`<color>`** - Solid color. Attributes: `name` (e.g., `".blue"`, `"#FF6B6B"`)

### Navigation & Presentation
- **`<navigationlink>`** - Link that pushes a view. Attributes: `destination`
- **`<toolbaritem>`** - Item in a toolbar. Attributes: `placement`
- **`<tabview>`** - Tab-based navigation container. Attributes: `selection`
- **`<tab>`** - Individual tab within a tabview. Attributes: `title`, `systemImage`, `value`

### Example: Complete Form
```html
<navigationstack>
    <form modifiers="navigationTitle('Settings').navigationBarTitleDisplayMode(.inline).toolbar(content: formToolbar)">
        <group template="formToolbar">
            <toolbaritem placement=".cancellationAction">
                <button onClick={handleCancel}>
                    <text>Cancel</text>
                </button>
            </toolbaritem>
            <toolbaritem placement=".confirmationAction">
                <button onClick={handleSave}>
                    <text modifiers="fontWeight(.semibold)">Save</text>
                </button>
            </toolbaritem>
        </group>
        
        <section>
            <text template="header">Account</text>
            <textfield><text>Username</text></textfield>
            <textfield><text>Email</text></textfield>
        </section>
        
        <section>
            <text template="header">Preferences</text>
            <toggle isOn="true">Enable notifications</toggle>
            <picker selection="1">
                <text>Option 1</text>
                <text>Option 2</text>
            </picker>
            <text template="footer">Customize your experience.</text>
        </section>
    </form>
</navigationstack>
```