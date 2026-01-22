# Building a Plant Tracker with VML

This tutorial walks you through creating a plant tracker app using VML (View Markup Language), a markup language for building SwiftUI interfaces.

## What is VML?

VML is a markup language that allows you to write SwiftUI views using an HTML-like syntax. It uses the `vml+swiftui` doctype and renders native SwiftUI components.

## Step 1: Create the VML Document

Create an `index.html` file with the basic VML document structure:

```html
<!doctype vml+swiftui>
<vml>
  <head></head>
  <body>
    <text>Hello, World!</text>
  </body>
</vml>
```

### Required Elements

- **`<!doctype vml+swiftui>`** - Document type declaration (must be first line)
- **`<vml>`** - Root element that wraps the entire document
- **`<head>`** - Metadata section (can be empty)
- **`<body>`** - Contains the view hierarchy

## VML Basics

### View Names

Use lowercase view names that correspond to SwiftUI views:

- `<text>` → `Text`
- `<vstack>` → `VStack`
- `<hstack>` → `HStack`
- `<button>` → `Button`
- `<image>` → `Image`
- `<list>` → `List`
- `<navigationstack>` → `NavigationStack`
- `<spacer>` → `Spacer`
- `<label>` → `Label`

### Attributes vs Modifiers

There are two ways to configure views:

**Attributes** are for view initializer parameters:
```html
<vstack spacing="16" alignment=".leading">
  ...
</vstack>
```

**Modifiers** are for styling and transforming views:
```html
<text modifiers="font(.largeTitle).bold().padding()">
  Welcome
</text>
```

## Step 2: Build the Plant Tracker UI

The plant tracker UI consists of:

1. A navigation stack with a title
2. A header section with the app name
3. A list of plants with their details
4. An add plant button

### Project Structure

The VML app has two key files:

- **`index.html`** - Minimal VML document structure (empty body)
- **`src/App.jsx`** - Contains the SwiftUI view markup

#### `index.html`
```html
<!doctype vml+swiftui>
<vml>
  <head></head>
  <body>
  </body>
</vml>
```

#### `src/App.jsx`
```html
<navigationstack modifiers="padding()">
  <vstack alignment=".leading" spacing="16">
    <!-- Header -->
    <vstack alignment=".leading" spacing="4">
      <text modifiers="font(.largeTitle).bold()">Plant Tracker</text>
      <text modifiers="font(.subheadline).foregroundStyle(.secondary)">Keep your plants happy and healthy</text>
    </vstack>

    <!-- Plant List -->
    <list>
      <!-- Each plant row -->
      <hstack spacing="12" modifiers="padding(.vertical, 8)">
        <image systemName="leaf.fill" modifiers="font(.title2).foregroundStyle(.green)" />
        <vstack alignment=".leading" spacing="4">
          <text modifiers="font(.headline)">Monstera</text>
          <text modifiers="font(.caption).foregroundStyle(.secondary)">Living Room</text>
          <text modifiers="font(.caption).foregroundStyle(.blue)">Water in 5 days</text>
        </vstack>
        <spacer />
        <button>
          <image systemName="drop.fill" modifiers="foregroundStyle(.blue)" />
        </button>
      </hstack>
    </list>

    <spacer />

    <!-- Add Plant Button -->
    <button modifiers="buttonStyle(.borderedProminent).frame(maxWidth: .infinity)">
      <label systemImage="plus.circle.fill">
        <text>Add Plant</text>
      </label>
    </button>
  </vstack>
  <text template="navigationTitle">My Plants</text>
</navigationstack>
```

### Key Patterns Used

#### Plant Row Layout
Each plant uses an `<hstack>` with:
- A leaf icon (`<image systemName="leaf.fill">`)
- Plant info in a `<vstack>` (name, location, watering status)
- A `<spacer />` to push the water button to the right
- A water button with a drop icon

#### Watering Status Colors
- Blue text for upcoming watering: `foregroundStyle(.blue)`
- Orange text for urgent: `foregroundStyle(.orange)`

#### Navigation Title
Uses the `template` attribute to set the navigation title:
```html
<text template="navigationTitle">My Plants</text>
```

## Next Steps

1. Add interactivity with bindings and event handlers
2. Implement the "Add Plant" sheet
3. Add data persistence
4. Add plant care reminders and notifications
