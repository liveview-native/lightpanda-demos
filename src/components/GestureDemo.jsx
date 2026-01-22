import { useState, useRef, useEffect } from 'react'

export default function GestureDemo() {
  const [tapCount, setTapCount] = useState(0);
  const [doubleTapCount, setDoubleTapCount] = useState(0);
  const [longPressCount, setLongPressCount] = useState(0);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [lastGesture, setLastGesture] = useState('None');

  const singleTapRef = useRef(null);
  const doubleTapRef = useRef(null);
  const longPressRef = useRef(null);
  const dragRef = useRef(null);
  const altDragRef = useRef(null);

  // Use explicit event listeners to test
  useEffect(() => {
    const singleTapEl = singleTapRef.current;
    const doubleTapEl = doubleTapRef.current;
    const longPressEl = longPressRef.current;

    const handleSingleTap = (e) => {
      console.log('=== Single Tap Event Listener ===', e);
      setTapCount(c => c + 1);
      setLastGesture('Single Tap (listener)');
    };

    const handleDoubleTap = (e) => {
      console.log('=== Double Tap Event Listener ===', e);
      setDoubleTapCount(c => c + 1);
      setLastGesture('Double Tap (listener)');
    };

    const handleLongPress = (e) => {
      console.log('=== Long Press Event Listener ===', e);
      setLongPressCount(c => c + 1);
      setLastGesture('Long Press (listener)');
    };

    if (singleTapEl) {
      singleTapEl.addEventListener('singleTap', handleSingleTap);
      console.log('Added singleTap listener to', singleTapEl);
    }
    if (doubleTapEl) {
      doubleTapEl.addEventListener('doubleTap', handleDoubleTap);
      console.log('Added doubleTap listener to', doubleTapEl);
    }
    if (longPressEl) {
      longPressEl.addEventListener('longPress', handleLongPress);
      console.log('Added longPress listener to', longPressEl);
    }

    // Drag gesture listeners - try multiple event name variations
    const dragEl = dragRef.current;
    const altDragEl = altDragRef.current;

    if (dragEl) {
      // Listen for the event names used in onChanged/onEnded
      dragEl.addEventListener('dragging', (e) => console.log('dragging event (listener):', e, e.detail));
      dragEl.addEventListener('dragEnd', (e) => console.log('dragEnd event (listener):', e, e.detail));
      console.log('Added drag listeners to', dragEl);
    }

    if (altDragEl) {
      altDragEl.addEventListener('simulDragging', (e) => console.log('simulDragging (listener):', e, e.detail));
      altDragEl.addEventListener('simulDragEnd', (e) => console.log('simulDragEnd (listener):', e, e.detail));
      console.log('Added simultaneous drag listeners to', altDragEl);
    }

    return () => {
      if (singleTapEl) singleTapEl.removeEventListener('singleTap', handleSingleTap);
      if (doubleTapEl) doubleTapEl.removeEventListener('doubleTap', handleDoubleTap);
      if (longPressEl) longPressEl.removeEventListener('longPress', handleLongPress);
    };
  }, []);

  return (
    <navigationstack>
      <scrollview modifiers="navigationTitle('Gesture Demo')">
        <vstack spacing="20" modifiers="padding()">

          {/* Status Display */}
          <vstack spacing="8" modifiers="padding().background(.secondary.opacity(0.1)).clipShape(.rect(cornerRadius: 12))">
            <text modifiers="font(.headline)">Last Gesture: {lastGesture}</text>
            <hstack spacing="16">
              <text>Taps: {tapCount}</text>
              <text>Double Taps: {doubleTapCount}</text>
              <text>Long Presses: {longPressCount}</text>
            </hstack>
          </vstack>

          {/* Single Tap */}
          <vstack
            ref={singleTapRef}
            spacing="8"
            onSingleTap={() => {
              console.log('Single tap fired (onSingleTap prop)');
              setTapCount(c => c + 1);
              setLastGesture('Single Tap');
            }}
            modifiers="padding(20).frame(maxWidth: .infinity).background(.blue.opacity(0.2)).clipShape(.rect(cornerRadius: 12)).onTapGesture(perform: singleTap)"
          >
            <image systemName="hand.tap" modifiers="font(.largeTitle)" />
            <text modifiers="font(.headline)">Single Tap</text>
            <text modifiers="font(.caption).foregroundStyle(.secondary)">onTapGesture(perform: singleTap)</text>
          </vstack>

          {/* Double Tap */}
          <vstack
            ref={doubleTapRef}
            spacing="8"
            onDoubleTap={() => {
              console.log('Double tap fired (onDoubleTap prop)');
              setDoubleTapCount(c => c + 1);
              setLastGesture('Double Tap');
            }}
            modifiers="padding(20).frame(maxWidth: .infinity).background(.green.opacity(0.2)).clipShape(.rect(cornerRadius: 12)).onTapGesture(count: 2, perform: doubleTap)"
          >
            <image systemName="hand.tap" modifiers="font(.largeTitle)" />
            <text modifiers="font(.headline)">Double Tap</text>
            <text modifiers="font(.caption).foregroundStyle(.secondary)">onTapGesture(count: 2, perform: doubleTap)</text>
          </vstack>

          {/* Long Press */}
          <vstack
            ref={longPressRef}
            spacing="8"
            onLongPress={() => {
              console.log('Long press fired (onLongPress prop)');
              setLongPressCount(c => c + 1);
              setLastGesture('Long Press');
            }}
            modifiers="padding(20).frame(maxWidth: .infinity).background(.orange.opacity(0.2)).clipShape(.rect(cornerRadius: 12)).onLongPressGesture(perform: longPress)"
          >
            <image systemName="hand.tap.fill" modifiers="font(.largeTitle)" />
            <text modifiers="font(.headline)">Long Press</text>
            <text modifiers="font(.caption).foregroundStyle(.secondary)">onLongPressGesture(perform: longPress)</text>
          </vstack>

          {/* Long Press with minimum duration */}
          <vstack
            spacing="8"
            onLongPress2s={() => {
              console.log('Long press 2s fired');
              setLongPressCount(c => c + 1);
              setLastGesture('Long Press (2s)');
            }}
            modifiers="padding(20).frame(maxWidth: .infinity).background(.purple.opacity(0.2)).clipShape(.rect(cornerRadius: 12)).onLongPressGesture(minimumDuration: 2, perform: longPress2s)"
          >
            <image systemName="timer" modifiers="font(.largeTitle)" />
            <text modifiers="font(.headline)">Long Press (2s)</text>
            <text modifiers="font(.caption).foregroundStyle(.secondary)">onLongPressGesture(minimumDuration: 2, perform: longPress2s)</text>
          </vstack>

          {/* Button with long press */}
          <button
            onButtonLongPress={() => {
              console.log('Button long press fired');
              setLongPressCount(c => c + 1);
              setLastGesture('Button Long Press');
            }}
            onClick={() => {
              console.log('Button tap fired');
              setTapCount(c => c + 1);
              setLastGesture('Button Tap');
            }}
            modifiers="onLongPressGesture(perform: buttonLongPress)"
          >
            <vstack spacing="8" modifiers="padding(20).frame(maxWidth: .infinity).background(.red.opacity(0.2)).clipShape(.rect(cornerRadius: 12))">
              <image systemName="button.horizontal" modifiers="font(.largeTitle)" />
              <text modifiers="font(.headline)">Button with Long Press</text>
              <text modifiers="font(.caption).foregroundStyle(.secondary)">Button onClick + onLongPressGesture</text>
            </vstack>
          </button>

          {/* Drag Gesture */}
          <vstack
            ref={dragRef}
            spacing="8"
            dragOffsetX={dragOffset.x.toString()}
            onDragging={(e) => {
              console.log('=== Drag Changed (onDragging) ===');
              console.log('Event:', e);
              console.log('Event detail:', e.detail);
              console.log('Event detail keys:', e.detail ? Object.keys(e.detail) : 'no detail');
              console.log('Full event stringify:', JSON.stringify(e.detail, null, 2));
              const translation = e.detail?.translation || e.detail || {};
              const x = translation.width ?? translation.x ?? 0;
              const y = translation.height ?? translation.y ?? 0;
              console.log('Parsed translation:', { x, y });
              setDragOffset({ x, y });
              setLastGesture(`Drag (${Math.round(x)}, ${Math.round(y)})`);
            }}
            onDragEnd={(e) => {
              console.log('=== Drag Ended (onDragEnd) ===');
              console.log('Event:', e);
              console.log('Event detail:', e.detail);
              console.log('Full event stringify:', JSON.stringify(e.detail, null, 2));
              setLastGesture('Drag Ended');
              setDragOffset({ x: 0, y: 0 });
            }}
            modifiers={`padding(20).frame(maxWidth: .infinity).background(.cyan.opacity(0.2)).clipShape(.rect(cornerRadius: 12)).offset(x: ${dragOffset.x}, y: ${dragOffset.y}).gesture(DragGesture().onChanged(dragging).onEnded(dragEnd)).animation(.snappy, value: dragOffsetX)`}
          >
            <image systemName="arrow.up.and.down.and.arrow.left.and.right" modifiers="font(.largeTitle)" />
            <text modifiers="font(.headline)">Drag Gesture</text>
            <text modifiers="font(.caption).foregroundStyle(.secondary)">.gesture(DragGesture().onChanged().onEnded())</text>
          </vstack>

          {/* Simultaneous Drag Gesture */}
          <vstack
            ref={altDragRef}
            spacing="8"
            onSimulDragging={(e) => {
              console.log('=== Simultaneous Drag Changed ===', e.detail);
              setLastGesture('Simultaneous Drag');
            }}
            onSimulDragEnd={(e) => {
              console.log('=== Simultaneous Drag Ended ===', e.detail);
              setLastGesture('Simultaneous Drag Ended');
            }}
            modifiers="padding(20).frame(maxWidth: .infinity).background(.mint.opacity(0.2)).clipShape(.rect(cornerRadius: 12)).simultaneousGesture(DragGesture().onChanged(simulDragging).onEnded(simulDragEnd))"
          >
            <image systemName="hand.draw" modifiers="font(.largeTitle)" />
            <text modifiers="font(.headline)">Simultaneous Drag</text>
            <text modifiers="font(.caption).foregroundStyle(.secondary)">.simultaneousGesture(DragGesture()...)</text>
          </vstack>

          {/* Reset Button */}
          <button onClick={() => {
            setTapCount(0);
            setDoubleTapCount(0);
            setLongPressCount(0);
            setDragOffset({ x: 0, y: 0 });
            setLastGesture('None');
          }}>
            <text modifiers="padding().frame(maxWidth: .infinity).background(.secondary.opacity(0.2)).clipShape(.rect(cornerRadius: 12))">Reset Counts</text>
          </button>

        </vstack>
      </scrollview>
    </navigationstack>
  )
}
