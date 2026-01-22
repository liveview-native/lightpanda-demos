import React, { useState, useEffect } from 'react';
import Reconciler from 'react-reconciler';

/**
 * Validates if a string is a valid XML/HTML attribute name to prevent DOMExceptions.
 */
const isValidAttribute = (name) => {
  return /^[a-zA-Z_:][-a-zA-Z0-9._:]*$/.test(name);
};

/**
 * CUSTOM HOST CONFIGURATION
 */
const hostConfig = {
  supportsMutation: true,
  supportsPersistence: false,
  supportsHydration: false,

  // ERROR HANDLING
  onUncaughtError(error, errorInfo) {
    console.error('Uncaught Error in CraneRenderer:', error, errorInfo);
  },
  onCaughtError(error, errorInfo) {
    console.error('Caught Error in CraneRenderer:', error, errorInfo);
  },
  onRecoverableError(error, errorInfo) {
    console.error('Recoverable Error in CraneRenderer:', error, errorInfo);
  },

  createInstance(type, props, rootContainerInstance, hostContext, internalInstanceHandle) {
    const element = document.createElement(type);
    
    Object.keys(props).forEach(propName => {
      if (propName === 'children' || propName === 'key' || propName === 'ref') return;
      
      if (propName.startsWith('on')) {
        const eventName = propName.toLowerCase().substring(2);
        element.addEventListener(eventName, props[propName]);
      } else if (propName === 'className') {
        element.setAttribute('class', props[propName]);
      } else if (isValidAttribute(propName)) {
        element.setAttribute(propName, props[propName]);
        // Avoid setting 'style' as a property because it's a read-only object (getter-only)
        if (propName !== 'style' && propName in element) {
          element[propName] = props[propName];
        }
      }
    });

    return element;
  },

  createTextInstance(text, rootContainerInstance, hostContext, internalInstanceHandle) {
    return document.createTextNode(text);
  },

  appendInitialChild(parentInstance, child) {
    parentInstance.appendChild(child);
  },

  finalizeInitialChildren(domElement, type, props) {
    return false;
  },

  prepareUpdate(domElement, type, oldProps, newProps) {
    // Just return true if there are any changes, actual diffing happens in commitUpdate
    for (const key in oldProps) {
      if (key !== 'children' && key !== 'key' && key !== 'ref' && !(key in newProps)) {
        return true;
      }
    }
    for (const key in newProps) {
      if (key !== 'children' && key !== 'key' && key !== 'ref' && oldProps[key] !== newProps[key]) {
        return true;
      }
    }
    return null;
  },

  // New API: commitUpdate(instance, type, prevProps, nextProps, internalHandle)
  commitUpdate(domElement, type, prevProps, nextProps, internalHandle) {
    // Handle removed props
    for (const propName in prevProps) {
      if (propName === 'children' || propName === 'key' || propName === 'ref') continue;
      if (propName in nextProps) continue;
      
      if (propName.startsWith('on')) {
        const eventName = propName.toLowerCase().substring(2);
        domElement.removeEventListener(eventName, prevProps[propName]);
      } else if (propName === 'className') {
        domElement.removeAttribute('class');
      } else if (isValidAttribute(propName)) {
        domElement.removeAttribute(propName);
      }
    }
    
    // Handle added/changed props
    for (const propName in nextProps) {
      if (propName === 'children' || propName === 'key' || propName === 'ref') continue;
      if (prevProps[propName] === nextProps[propName]) continue;
      
      const value = nextProps[propName];
      
      if (propName.startsWith('on')) {
        const eventName = propName.toLowerCase().substring(2);
        if (prevProps[propName]) {
          domElement.removeEventListener(eventName, prevProps[propName]);
        }
        if (value) {
          domElement.addEventListener(eventName, value);
        }
      } else if (propName === 'className') {
        domElement.setAttribute('class', value || '');
      } else if (isValidAttribute(propName)) {
        if (value === null || value === undefined) {
          domElement.removeAttribute(propName);
        } else {
          domElement.setAttribute(propName, value);
          // Avoid setting 'style' as a property because it's a read-only object (getter-only)
          if (propName !== 'style' && propName in domElement) {
            domElement[propName] = value;
          }
        }
      }
    }
  },

  commitTextUpdate(textInstance, oldText, newText) {
    textInstance.nodeValue = newText;
  },

  appendChildToContainer(container, child) {
    container.appendChild(child);
  },

  appendChild(parentInstance, child) {
    parentInstance.appendChild(child);
  },

  insertBefore(parentInstance, child, beforeChild) {
    parentInstance.insertBefore(child, beforeChild);
  },

  insertInContainerBefore(container, child, beforeChild) {
    container.insertBefore(child, beforeChild);
  },

  removeChildFromContainer(container, child) {
    container.removeChild(child);
  },

  removeChild(parentInstance, child) {
    parentInstance.removeChild(child);
  },

  now: typeof performance !== 'undefined' ? performance.now : Date.now,
  
  resolveEventTimeStamp() { return -1; },
  resolveEventType() { return null; },
  trackSchedulerEvent() {},
  getCurrentEventPriority() { return 1; },
  resolveUpdatePriority() { return 1; },
  getCurrentUpdatePriority() { return 0; },
  setCurrentUpdatePriority() {},
  shouldAttemptEagerTransition() { return false; },
  getPublicInstance(instance) { return instance; },
  prepareForCommit() { return null; },
  resetAfterCommit() {},
  detachDeletedInstance() {},
  isPrimaryRenderer: true,
  warnsIfNotActing: true,
  getInstanceFromNode(node) { return node._reactInternalFiber || null; },
  beforeActiveInstanceBlur() {},
  afterActiveInstanceBlur() {},
  preparePortalMount() {},
  scheduleTimeout: setTimeout,
  cancelTimeout: clearTimeout,
  noTimeout: -1,
  scheduleMicrotask: (cb) => queueMicrotask(cb),
  getRootHostContext() { return {}; },
  getChildHostContext() { return {}; },
  shouldSetTextContent() { return false; },
  clearContainer(container) { container.innerHTML = ''; },
};

const MyReconciler = Reconciler(hostConfig);

/**
 * CRANE RENDERER API
 */
const CraneRenderer = {
  createRoot(container) {
    const root = MyReconciler.createContainer(
      container, 
      1, 
      null, 
      false, 
      null, 
      '', 
      (error, errorInfo) => hostConfig.onUncaughtError(error, errorInfo),
      (error, errorInfo) => hostConfig.onCaughtError(error, errorInfo),
      (error, errorInfo) => hostConfig.onRecoverableError(error, errorInfo),
      () => {}, // onDefaultTransitionIndicator
      null      // transitionCallbacks
    );
    
    return {
      render(element) {
        MyReconciler.updateContainer(element, root, null, null);
      },
      unmount() {
        MyReconciler.updateContainer(null, root, null, null);
      }
    };
  }
};

export default CraneRenderer;