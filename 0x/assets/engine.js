//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
//endregion
//region block: imports
var imul_0 = Math.imul;
var isView = ArrayBuffer.isView;
var clz32 = Math.clz32;
var hypot = Math.hypot;
//endregion
//region block: pre-declaration
initMetadataForInterface(CharSequence, 'CharSequence');
initMetadataForInterface(Comparable, 'Comparable');
initMetadataForClass(Number_0, 'Number');
initMetadataForClass(asSequence$$inlined$Sequence$1);
initMetadataForClass(sortedWith$1);
initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
initMetadataForInterface(Collection, 'Collection');
initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForCompanion(Companion);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_0);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForClass(arrayIterator$1);
initMetadataForObject(Digit, 'Digit');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [KtList, Collection]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [Collection, KtSet]);
initMetadataForCompanion(Companion_1);
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [KtList, Collection]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [Collection, KtSet]);
initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [Collection, KtSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapKeysDefault$iterator$1);
initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
initMetadataForClass(HashMapValuesDefault$iterator$1);
initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [Collection, KtSet]);
initMetadataForCompanion(Companion_2);
initMetadataForClass(Itr, 'Itr');
initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
function containsAllEntries(m) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(m, Collection)) {
      tmp = m.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = m.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.m5(entry);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
initMetadataForInterface(InternalMap, 'InternalMap');
initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [Collection, KtSet]);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForInterface(KClass, 'KClass');
initMetadataForClass(KClassImpl, 'KClassImpl', VOID, VOID, [KClass]);
initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
initMetadataForClass(SimpleKClassImpl, 'SimpleKClassImpl', VOID, KClassImpl);
initMetadataForInterface(KProperty1, 'KProperty1');
initMetadataForObject(PrimitiveClasses, 'PrimitiveClasses');
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForCompanion(Companion_3);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
initMetadataForClass(AbstractMap$keys$1$iterator$1);
initMetadataForClass(AbstractMap$values$1$iterator$1);
initMetadataForCompanion(Companion_4);
initMetadataForClass(AbstractSet, 'AbstractSet', VOID, AbstractCollection, [KtSet]);
initMetadataForClass(AbstractMap$keys$1, VOID, VOID, AbstractSet);
initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
initMetadataForCompanion(Companion_5);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForClass(IndexedValue, 'IndexedValue');
initMetadataForClass(IndexingIterable, 'IndexingIterable');
initMetadataForClass(IndexingIterator, 'IndexingIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(FilteringSequence$iterator$1);
initMetadataForClass(FilteringSequence, 'FilteringSequence');
initMetadataForClass(TransformingSequence$iterator$1);
initMetadataForClass(TransformingSequence, 'TransformingSequence');
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList]);
initMetadataForClass(Random, 'Random');
initMetadataForObject(Default, 'Default', VOID, Random);
initMetadataForCompanion(Companion_6);
initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
initMetadataForCompanion(Companion_7);
initMetadataForClass(IntProgression, 'IntProgression');
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_8);
initMetadataForClass(LazyThreadSafetyMode, 'LazyThreadSafetyMode', VOID, Enum);
initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(Triple, 'Triple');
initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
initMetadataForClass(elementDescriptors$1);
initMetadataForClass(elementDescriptors$$inlined$Iterable$1);
initMetadataForClass(elementNames$1);
initMetadataForClass(elementNames$$inlined$Iterable$1);
initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
initMetadataForInterface(CachedNames, 'CachedNames');
initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
initMetadataForClass(SerialKind, 'SerialKind');
initMetadataForObject(ENUM, 'ENUM', VOID, SerialKind);
initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
initMetadataForObject(BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
initMetadataForObject(INT, 'INT', VOID, PrimitiveKind);
initMetadataForObject(DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
initMetadataForObject(STRING, 'STRING', VOID, PrimitiveKind);
initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
initMetadataForObject(CLASS, 'CLASS', VOID, StructureKind);
initMetadataForObject(LIST, 'LIST', VOID, StructureKind);
initMetadataForObject(OBJECT, 'OBJECT', VOID, StructureKind);
initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer');
initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
initMetadataForClass(EnumSerializer, 'EnumSerializer');
initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
function typeParametersSerializers() {
  return get_EMPTY_SERIALIZER_ARRAY();
}
initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer');
initMetadataForObject(StringSerializer, 'StringSerializer');
initMetadataForObject(DoubleSerializer, 'DoubleSerializer');
initMetadataForObject(IntSerializer, 'IntSerializer');
initMetadataForObject(BooleanSerializer, 'BooleanSerializer');
initMetadataForClass(PrimitiveSerialDescriptor, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForCompanion(Companion_9);
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(GuillotineSheet, 'GuillotineSheet');
initMetadataForClass(FreeRect, 'FreeRect');
initMetadataForClass(RawCut, 'RawCut');
initMetadataForClass(FreeChoice, 'FreeChoice', VOID, Enum);
initMetadataForClass(SplitRule, 'SplitRule', VOID, Enum);
initMetadataForClass(BarStock, 'BarStock');
initMetadataForClass(LinearPart, 'LinearPart');
initMetadataForClass(LinearSettings, 'LinearSettings', LinearSettings);
initMetadataForClass(BarPiece, 'BarPiece');
initMetadataForClass(BarLayout, 'BarLayout');
initMetadataForClass(LinearResult, 'LinearResult');
initMetadataForClass(Run, 'Run');
initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_4, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_5, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_6, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_7, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(LinearOptimizer, 'LinearOptimizer');
initMetadataForClass(Grain, 'Grain', VOID, Enum);
initMetadataForCompanion(Companion_10);
initMetadataForClass(Edges, 'Edges', Edges);
initMetadataForClass(SheetStock, 'SheetStock');
initMetadataForClass(PanelPart, 'PanelPart');
initMetadataForCompanion(Companion_11);
initMetadataForClass(Trim, 'Trim', Trim);
initMetadataForClass(Priority, 'Priority', VOID, Enum);
initMetadataForClass(Effort, 'Effort', VOID, Enum);
initMetadataForClass(PanelSettings, 'PanelSettings', PanelSettings);
initMetadataForClass(Placement, 'Placement');
initMetadataForClass(CutDirection, 'CutDirection', VOID, Enum);
initMetadataForClass(Cut, 'Cut');
initMetadataForClass(Offcut, 'Offcut');
initMetadataForClass(SheetLayout, 'SheetLayout');
initMetadataForClass(UnplacedReason, 'UnplacedReason', VOID, Enum);
initMetadataForClass(UnplacedPart, 'UnplacedPart');
initMetadataForClass(PanelResult, 'PanelResult');
initMetadataForObject(EdgeBanding, 'EdgeBanding');
initMetadataForClass(sam$kotlin_Comparator$0_8, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(PanelOptimizer, 'PanelOptimizer');
initMetadataForClass(Order, 'Order', VOID, Enum);
initMetadataForClass(SearchPlan, 'SearchPlan');
initMetadataForClass(Solution, 'Solution');
initMetadataForClass(sam$kotlin_Comparator$0_9, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Search, 'Search');
initMetadataForClass(sam$kotlin_Comparator$0_10, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(PartShape, 'PartShape', VOID, Enum);
initMetadataForClass(Point, 'Point');
initMetadataForClass(Blank, 'Blank');
initMetadataForObject(Shapes, 'Shapes');
initMetadataForClass(CutLine, 'CutLine');
initMetadataForClass(GlassLine, 'GlassLine');
initMetadataForClass(AccessoryLine, 'AccessoryLine');
initMetadataForClass(Kind, 'Kind', VOID, Enum);
initMetadataForClass(OpeningProblem, 'OpeningProblem');
initMetadataForClass(CutList, 'CutList');
initMetadataForObject(FrameCalculator, 'FrameCalculator');
initMetadataForCompanion(Companion_12);
initMetadataForObject($serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Formula, 'Formula', Formula, VOID, VOID, VOID, VOID, {0: $serializer_getInstance});
initMetadataForCompanion(Companion_13);
initMetadataForClass(Cut_0, 'Cut', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_13});
initMetadataForCompanion(Companion_14);
initMetadataForObject($serializer_0, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Profile, 'Profile', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_0});
initMetadataForCompanion(Companion_15);
initMetadataForObject($serializer_1, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(PieceRule, 'PieceRule', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_1});
initMetadataForCompanion(Companion_16);
initMetadataForObject($serializer_2, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(GlassRule, 'GlassRule', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_2});
initMetadataForCompanion(Companion_17);
initMetadataForClass(AccessoryUnit, 'AccessoryUnit', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_17});
initMetadataForCompanion(Companion_18);
initMetadataForObject($serializer_3, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(AccessoryRule, 'AccessoryRule', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_3});
initMetadataForCompanion(Companion_19);
initMetadataForObject($serializer_4, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(WindowType, 'WindowType', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_4});
initMetadataForCompanion(Companion_20);
initMetadataForClass(FrameSystem, 'FrameSystem');
initMetadataForCompanion(Companion_21);
initMetadataForClass(Caution, 'Caution', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_21});
initMetadataForCompanion(Companion_22);
initMetadataForClass(Material, 'Material', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_22});
initMetadataForCompanion(Companion_23);
initMetadataForClass(Opening, 'Opening');
initMetadataForObject(Presets, 'Presets');
initMetadataForClass(Materials, 'Materials', Materials);
initMetadataForClass(CutGroup, 'CutGroup');
initMetadataForClass(Estimate, 'Estimate');
initMetadataForClass(sam$kotlin_Comparator$0_11, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_12, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Estimator$tilesForCuts$Need, 'Need');
initMetadataForObject(Estimator, 'Estimator');
initMetadataForCompanion(Companion_24);
initMetadataForClass(Rect, 'Rect');
initMetadataForClass(Tile, 'Tile');
initMetadataForClass(Pattern, 'Pattern', VOID, Enum);
initMetadataForClass(Start, 'Start', VOID, Enum);
initMetadataForCompanion(Companion_25);
initMetadataForClass(Surface, 'Surface');
initMetadataForClass(LayoutSettings, 'LayoutSettings', LayoutSettings);
initMetadataForClass(LaidTile, 'LaidTile');
initMetadataForClass(Layout, 'Layout');
initMetadataForClass(Edge, 'Edge');
initMetadataForClass(sam$kotlin_Comparator$0_13, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_14, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(Planner, 'Planner');
//endregion
function CharSequence() {
}
function Comparable() {
}
function Number_0() {
}
function toList(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.length) {
    case 0:
      tmp = emptyList();
      break;
    case 1:
      tmp = listOf(_this__u8e3s4[0]);
      break;
    default:
      // Inline function 'kotlin.collections.copyOf' call

      // Inline function 'kotlin.collections.copyOf' call

      // Inline function 'kotlin.js.asDynamic' call

      var tmp$ret$0 = _this__u8e3s4.slice();
      tmp = asList(tmp$ret$0);
      break;
  }
  return tmp;
}
function withIndex(_this__u8e3s4) {
  return new IndexingIterable(withIndex$lambda(_this__u8e3s4));
}
function get_indices(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex(_this__u8e3s4));
}
function indexOf(_this__u8e3s4, element) {
  if (element == null) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (_this__u8e3s4[index] == null) {
          return index;
        }
      }
       while (inductionVariable <= last);
  } else {
    var inductionVariable_0 = 0;
    var last_0 = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, _this__u8e3s4[index_0])) {
          return index_0;
        }
      }
       while (inductionVariable_0 <= last_0);
  }
  return -1;
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.d(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.d(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.d(truncated);
  }
  buffer.d(postfix);
  return buffer;
}
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
}
function withIndex$lambda($this_withIndex) {
  return function () {
    return arrayIterator($this_withIndex);
  };
}
function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.d(prefix);
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.e();
  $l$loop: while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.d(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.d(truncated);
  }
  buffer.d(postfix);
  return buffer;
}
function toHashSet(_this__u8e3s4) {
  return toCollection(_this__u8e3s4, HashSet_init_$Create$_0(mapCapacity(collectionSizeOrDefault(_this__u8e3s4, 12))));
}
function toBooleanArray(_this__u8e3s4) {
  var result = booleanArray(_this__u8e3s4.h());
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    result[_unary__edvuaz] = element;
  }
  return result;
}
function take(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  if (isInterface(_this__u8e3s4, Collection)) {
    if (n >= _this__u8e3s4.h())
      return toList_0(_this__u8e3s4);
    if (n === 1)
      return listOf(first_0(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var _iterator__ex2g4s = _this__u8e3s4.e();
  $l$loop: while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    list.l(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function first(_this__u8e3s4) {
  if (_this__u8e3s4.m())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.n(0);
}
function distinct(_this__u8e3s4) {
  return toList_0(toMutableSet(_this__u8e3s4));
}
function firstOrNull(_this__u8e3s4) {
  return _this__u8e3s4.m() ? null : _this__u8e3s4.n(0);
}
function asSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function toList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.h()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.n(0);
        } else {
          tmp_0 = _this__u8e3s4.e().g();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
}
function plus(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection)) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.h() + elements.h() | 0);
    result.o(_this__u8e3s4);
    result.o(elements);
    return result;
  } else {
    var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
    addAll(result_0, elements);
    return result_0;
  }
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.h() <= 1)
      return toList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_0(_this__u8e3s4);
  sortWith_0(this_1, comparator);
  return this_1;
}
function sum(_this__u8e3s4) {
  var sum = 0;
  var _iterator__ex2g4s = _this__u8e3s4.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    sum = sum + element | 0;
  }
  return sum;
}
function random(_this__u8e3s4, random) {
  if (_this__u8e3s4.m())
    throw NoSuchElementException_init_$Create$_0('Collection is empty.');
  return elementAt(_this__u8e3s4, random.p(_this__u8e3s4.h()));
}
function toMutableList(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function withIndex_0(_this__u8e3s4) {
  return new IndexingIterable(withIndex$lambda_0(_this__u8e3s4));
}
function toCollection(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    destination.l(item);
  }
  return destination;
}
function first_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.e();
    if (!iterator.f())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.g();
  }
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
}
function toMutableList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList(_this__u8e3s4);
  return toCollection(_this__u8e3s4, ArrayList_init_$Create$());
}
function elementAt(_this__u8e3s4, index) {
  if (isInterface(_this__u8e3s4, KtList))
    return _this__u8e3s4.n(index);
  return elementAtOrElse(_this__u8e3s4, index, elementAt$lambda(index));
}
function elementAtOrElse(_this__u8e3s4, index, defaultValue) {
  if (isInterface(_this__u8e3s4, KtList)) {
    // Inline function 'kotlin.collections.getOrElse' call
    return (0 <= index ? index < _this__u8e3s4.h() : false) ? _this__u8e3s4.n(index) : defaultValue(index);
  }
  if (index < 0)
    return defaultValue(index);
  var iterator = _this__u8e3s4.e();
  var count = 0;
  while (iterator.f()) {
    var element = iterator.g();
    var _unary__edvuaz = count;
    count = _unary__edvuaz + 1 | 0;
    if (index === _unary__edvuaz)
      return element;
  }
  return defaultValue(index);
}
function asSequence$$inlined$Sequence$1($this_asSequence) {
  this.q_1 = $this_asSequence;
}
protoOf(asSequence$$inlined$Sequence$1).e = function () {
  return this.q_1.e();
};
function withIndex$lambda_0($this_withIndex) {
  return function () {
    return $this_withIndex.e();
  };
}
function elementAt$lambda($index) {
  return function (it) {
    throw IndexOutOfBoundsException_init_$Create$_0("Collection doesn't contain element at index " + $index + '.');
  };
}
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_7().r_1;
  return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
}
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function toList_1(_this__u8e3s4) {
  var it = _this__u8e3s4.e();
  if (!it.f())
    return emptyList();
  var element = it.g();
  if (!it.f())
    return listOf(element);
  var dst = ArrayList_init_$Create$();
  dst.l(element);
  while (it.f()) {
    dst.l(it.g());
  }
  return dst;
}
function filter(_this__u8e3s4, predicate) {
  return new FilteringSequence(_this__u8e3s4, true, predicate);
}
function map(_this__u8e3s4, transform) {
  return new TransformingSequence(_this__u8e3s4, transform);
}
function sortedWith_0(_this__u8e3s4, comparator) {
  return new sortedWith$1(_this__u8e3s4, comparator);
}
function toMutableList_1(_this__u8e3s4) {
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    destination.l(item);
  }
  return destination;
}
function sortedWith$1($this_sortedWith, $comparator) {
  this.s_1 = $this_sortedWith;
  this.t_1 = $comparator;
}
protoOf(sortedWith$1).e = function () {
  var sortedList = toMutableList_1(this.s_1);
  sortWith_0(sortedList, this.t_1);
  return sortedList.e();
};
function _Char___init__impl__6a9atx(value) {
  return value;
}
function _get_value__a43j40($this) {
  return $this;
}
function Char__compareTo_impl_ypi4mb($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__minus_impl_a2frrh($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__toInt_impl_vasixd($this) {
  return _get_value__a43j40($this);
}
function toString($this) {
  // Inline function 'kotlin.js.unsafeCast' call
  return String.fromCharCode(_get_value__a43j40($this));
}
function Char() {
}
function KtList() {
}
function Collection() {
}
function KtSet() {
}
function Entry() {
}
function KtMap() {
}
function Companion() {
}
var Companion_instance;
function Companion_getInstance() {
  return Companion_instance;
}
function Enum(name, ordinal) {
  this.e1_1 = name;
  this.f1_1 = ordinal;
}
protoOf(Enum).g1 = function (other) {
  return compareTo(this.f1_1, other.f1_1);
};
protoOf(Enum).c = function (other) {
  return this.g1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.e1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_0() {
  Companion_instance_0 = this;
  this.h1_1 = new Long(0, -2147483648);
  this.i1_1 = new Long(-1, 2147483647);
  this.j1_1 = 8;
  this.k1_1 = 64;
}
var Companion_instance_0;
function Companion_getInstance_0() {
  if (Companion_instance_0 == null)
    new Companion_0();
  return Companion_instance_0;
}
function Long(low, high) {
  Companion_getInstance_0();
  Number_0.call(this);
  this.l1_1 = low;
  this.m1_1 = high;
}
protoOf(Long).n1 = function (other) {
  return compare(this, other);
};
protoOf(Long).c = function (other) {
  return this.n1(other instanceof Long ? other : THROW_CCE());
};
protoOf(Long).toString = function () {
  return toStringImpl(this, 10);
};
protoOf(Long).equals = function (other) {
  var tmp;
  if (other instanceof Long) {
    tmp = equalsLong(this, other);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Long).hashCode = function () {
  return hashCode(this);
};
protoOf(Long).valueOf = function () {
  return toNumber(this);
};
function abs(_this__u8e3s4) {
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (_this__u8e3s4 < 0) {
    // Inline function 'kotlin.js.internal.unaryMinus' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = -_this__u8e3s4;
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function FunctionAdapter() {
}
function arrayIterator(array) {
  return new arrayIterator$1(array);
}
function booleanArray(size) {
  var tmp0 = 'BooleanArray';
  // Inline function 'withType' call
  var array = fillArrayVal(Array(size), false);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function fillArrayVal(array, initValue) {
  var inductionVariable = 0;
  var last = array.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      array[i] = initValue;
    }
     while (!(i === last));
  return array;
}
function booleanArrayOf(arr) {
  var tmp0 = 'BooleanArray';
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'withType' call
  var array = arr.slice();
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function arrayIterator$1($array) {
  this.q1_1 = $array;
  this.p1_1 = 0;
}
protoOf(arrayIterator$1).f = function () {
  return !(this.p1_1 === this.q1_1.length);
};
protoOf(arrayIterator$1).g = function () {
  var tmp;
  if (!(this.p1_1 === this.q1_1.length)) {
    var _unary__edvuaz = this.p1_1;
    this.p1_1 = _unary__edvuaz + 1 | 0;
    tmp = this.q1_1[_unary__edvuaz];
  } else {
    throw NoSuchElementException_init_$Create$_0('' + this.p1_1);
  }
  return tmp;
};
function get_buf() {
  _init_properties_bitUtils_kt__nfcg4k();
  return buf;
}
var buf;
function get_bufFloat64() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufFloat64;
}
var bufFloat64;
var bufFloat32;
function get_bufInt32() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufInt32;
}
var bufInt32;
function get_lowIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return lowIndex;
}
var lowIndex;
function get_highIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return highIndex;
}
var highIndex;
function getNumberHashCode(obj) {
  _init_properties_bitUtils_kt__nfcg4k();
  // Inline function 'kotlin.js.jsBitwiseOr' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  if ((obj | 0) === obj) {
    return numberToInt(obj);
  }
  get_bufFloat64()[0] = obj;
  return imul_0(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
}
var properties_initialized_bitUtils_kt_i2bo3e;
function _init_properties_bitUtils_kt__nfcg4k() {
  if (!properties_initialized_bitUtils_kt_i2bo3e) {
    properties_initialized_bitUtils_kt_i2bo3e = true;
    buf = new ArrayBuffer(8);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat64 = new Float64Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat32 = new Float32Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufInt32 = new Int32Array(get_buf());
    // Inline function 'kotlin.run' call
    get_bufFloat64()[0] = -1.0;
    lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
    highIndex = 1 - get_lowIndex() | 0;
  }
}
function get_ZERO() {
  _init_properties_boxedLong_kt__v24qrw();
  return ZERO;
}
var ZERO;
function get_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return ONE;
}
var ONE;
function get_NEG_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return NEG_ONE;
}
var NEG_ONE;
function get_MAX_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MAX_VALUE;
}
var MAX_VALUE;
function get_MIN_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MIN_VALUE;
}
var MIN_VALUE;
function get_TWO_PWR_24_() {
  _init_properties_boxedLong_kt__v24qrw();
  return TWO_PWR_24_;
}
var TWO_PWR_24_;
function get_longArrayClass() {
  _init_properties_boxedLong_kt__v24qrw();
  return longArrayClass;
}
var longArrayClass;
function compare(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (equalsLong(_this__u8e3s4, other)) {
    return 0;
  }
  var thisNeg = isNegative(_this__u8e3s4);
  var otherNeg = isNegative(other);
  return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
}
function convertToInt(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.l1_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.m1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
}
function toStringImpl(_this__u8e3s4, radix) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return '0';
  }
  if (isNegative(_this__u8e3s4)) {
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      var radixLong = fromInt(radix);
      var div = divide(_this__u8e3s4, radixLong);
      var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
      var tmp = toStringImpl(div, radix);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      return tmp + rem.toString(radix);
    } else {
      return '-' + toStringImpl(negate(_this__u8e3s4), radix);
    }
  }
  var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
  var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
  var rem_0 = _this__u8e3s4;
  var result = '';
  while (true) {
    var remDiv = divide(rem_0, radixToPower);
    var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var digits = intval.toString(radix);
    rem_0 = remDiv;
    if (isZero(rem_0)) {
      return digits + result;
    } else {
      while (digits.length < digitsPerTime) {
        digits = '0' + digits;
      }
      result = digits + result;
    }
  }
}
function equalsLong(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.m1_1 === other.m1_1 && _this__u8e3s4.l1_1 === other.l1_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.l1_1 ^ l.m1_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.m1_1 < 0;
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.l1_1 >= 0 ? _this__u8e3s4.l1_1 : 4.294967296E9 + _this__u8e3s4.l1_1;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.m1_1 === 0 && _this__u8e3s4.l1_1 === 0;
}
function multiply(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  } else if (isZero(other)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = multiply(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(multiply(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(multiply(_this__u8e3s4, negate(other)));
  }
  if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
    return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
  }
  var a48 = _this__u8e3s4.m1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.m1_1 & 65535;
  var a16 = _this__u8e3s4.l1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.l1_1 & 65535;
  var b48 = other.m1_1 >>> 16 | 0;
  var b32 = other.m1_1 & 65535;
  var b16 = other.l1_1 >>> 16 | 0;
  var b00 = other.l1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + imul_0(a00, b00) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + imul_0(a16, b00) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c16 = c16 + imul_0(a00, b16) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + imul_0(a32, b00) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a16, b16) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a00, b32) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (((imul_0(a48, b00) + imul_0(a32, b16) | 0) + imul_0(a16, b32) | 0) + imul_0(a00, b48) | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function negate(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(invert(_this__u8e3s4), new Long(1, 0));
}
function fromNumber(value) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isNaN_0(value)) {
    return get_ZERO();
  } else if (value <= -9.223372036854776E18) {
    return get_MIN_VALUE();
  } else if (value + 1 >= 9.223372036854776E18) {
    return get_MAX_VALUE();
  } else if (value < 0) {
    return negate(fromNumber(-value));
  } else {
    var twoPwr32 = 4.294967296E9;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp = value % twoPwr32 | 0;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp$ret$1 = value / twoPwr32 | 0;
    return new Long(tmp, tmp$ret$1);
  }
}
function add(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  var a48 = _this__u8e3s4.m1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.m1_1 & 65535;
  var a16 = _this__u8e3s4.l1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.l1_1 & 65535;
  var b48 = other.m1_1 >>> 16 | 0;
  var b32 = other.m1_1 & 65535;
  var b16 = other.l1_1 >>> 16 | 0;
  var b00 = other.l1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + (a00 + b00 | 0) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + (a16 + b16 | 0) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + (a32 + b32 | 0) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (a48 + b48 | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function isOdd(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return (_this__u8e3s4.l1_1 & 1) === 1;
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.l1_1, ~_this__u8e3s4.m1_1);
}
function divide(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(other)) {
    throw Exception_init_$Create$_0('division by zero');
  } else if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
      return get_MIN_VALUE();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ONE();
    } else {
      var halfThis = shiftRight(_this__u8e3s4, 1);
      var approx = shiftLeft(divide(halfThis, other), 1);
      if (equalsLong(approx, get_ZERO())) {
        return isNegative(other) ? get_ONE() : get_NEG_ONE();
      } else {
        var rem = subtract(_this__u8e3s4, multiply(other, approx));
        return add(approx, divide(rem, other));
      }
    }
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = divide(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(divide(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(divide(_this__u8e3s4, negate(other)));
  }
  var res = get_ZERO();
  var rem_0 = _this__u8e3s4;
  while (greaterThanOrEqual(rem_0, other)) {
    var approxDouble = toNumber(rem_0) / toNumber(other);
    var approx2 = Math.max(1.0, Math.floor(approxDouble));
    var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
    var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
    var approxRes = fromNumber(approx2);
    var approxRem = multiply(approxRes, other);
    while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
      approx2 = approx2 - delta;
      approxRes = fromNumber(approx2);
      approxRem = multiply(approxRes, other);
    }
    if (isZero(approxRes)) {
      approxRes = get_ONE();
    }
    res = add(res, approxRes);
    rem_0 = subtract(rem_0, approxRem);
  }
  return res;
}
function shiftRight(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.l1_1 >>> numBits_0 | 0 | _this__u8e3s4.m1_1 << (32 - numBits_0 | 0), _this__u8e3s4.m1_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.m1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.m1_1 >= 0 ? 0 : -1);
    }
  }
}
function shiftLeft(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.l1_1 << numBits_0, _this__u8e3s4.m1_1 << numBits_0 | (_this__u8e3s4.l1_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.l1_1 << (numBits_0 - 32 | 0));
    }
  }
}
function greaterThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) > 0;
}
function greaterThanOrEqual(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) >= 0;
}
function numberToLong(a) {
  _init_properties_boxedLong_kt__v24qrw();
  var tmp;
  if (a instanceof Long) {
    tmp = a;
  } else {
    tmp = fromNumber(a);
  }
  return tmp;
}
function isLongArray(a) {
  _init_properties_boxedLong_kt__v24qrw();
  return isJsArray(a) && a.$type$ === 'LongArray';
}
function longArrayClass$lambda(it) {
  _init_properties_boxedLong_kt__v24qrw();
  return !(it == null) ? isLongArray(it) : false;
}
var properties_initialized_boxedLong_kt_lfwt2;
function _init_properties_boxedLong_kt__v24qrw() {
  if (!properties_initialized_boxedLong_kt_lfwt2) {
    properties_initialized_boxedLong_kt_lfwt2 = true;
    ZERO = fromInt(0);
    ONE = fromInt(1);
    NEG_ONE = fromInt(-1);
    MAX_VALUE = new Long(-1, 2147483647);
    MIN_VALUE = new Long(0, -2147483648);
    TWO_PWR_24_ = fromInt(16777216);
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp = Array;
    longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
  }
}
function charSequenceGet(a, index) {
  var tmp;
  if (isString(a)) {
    tmp = charCodeAt(a, index);
  } else {
    tmp = a.b(index);
  }
  return tmp;
}
function isString(a) {
  return typeof a === 'string';
}
function charCodeAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.charCodeAt(index);
}
function charSequenceLength(a) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = a.length;
  } else {
    tmp = a.a();
  }
  return tmp;
}
function arrayToString(array) {
  return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
}
function contentEqualsInternal(_this__u8e3s4, other) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  // Inline function 'kotlin.js.asDynamic' call
  var b = other;
  if (a === b)
    return true;
  if (a == null || b == null || !isArrayish(b) || a.length != b.length)
    return false;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals(a[i], b[i])) {
        return false;
      }
    }
     while (inductionVariable < last);
  return true;
}
function contentHashCodeInternal(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  if (a == null)
    return 0;
  var result = 1;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      result = imul_0(result, 31) + hashCode_0(a[i]) | 0;
    }
     while (inductionVariable < last);
  return result;
}
function arrayToString$lambda(it) {
  return toString_1(it);
}
function compareTo(a, b) {
  var tmp;
  switch (typeof a) {
    case 'number':
      var tmp_0;
      if (typeof b === 'number') {
        tmp_0 = doubleCompareTo(a, b);
      } else {
        if (b instanceof Long) {
          tmp_0 = doubleCompareTo(a, toNumber(b));
        } else {
          tmp_0 = primitiveCompareTo(a, b);
        }
      }

      tmp = tmp_0;
      break;
    case 'string':
    case 'boolean':
    case 'bigint':
      tmp = primitiveCompareTo(a, b);
      break;
    default:
      tmp = compareToDoNotIntrinsicify(a, b);
      break;
  }
  return tmp;
}
function doubleCompareTo(a, b) {
  var tmp;
  if (a < b) {
    tmp = -1;
  } else if (a > b) {
    tmp = 1;
  } else if (a === b) {
    var tmp_0;
    if (a !== 0) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      var ia = 1 / a;
      var tmp_1;
      // Inline function 'kotlin.js.asDynamic' call
      if (ia === 1 / b) {
        tmp_1 = 0;
      } else {
        if (ia < 0) {
          tmp_1 = -1;
        } else {
          tmp_1 = 1;
        }
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else if (a !== a) {
    tmp = b !== b ? 0 : 1;
  } else {
    tmp = -1;
  }
  return tmp;
}
function primitiveCompareTo(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareToDoNotIntrinsicify(a, b) {
  return a.c(b);
}
function identityHashCode(obj) {
  return getObjectHashCode(obj);
}
function getObjectHashCode(obj) {
  // Inline function 'kotlin.js.jsIn' call
  if (!('kotlinHashCodeValue$' in obj)) {
    var hash = calculateRandomHash();
    var descriptor = new Object();
    descriptor.value = hash;
    descriptor.enumerable = false;
    Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return obj['kotlinHashCodeValue$'];
}
function calculateRandomHash() {
  // Inline function 'kotlin.js.jsBitwiseOr' call
  return Math.random() * 4.294967296E9 | 0;
}
function objectCreate(proto) {
  proto = proto === VOID ? null : proto;
  return Object.create(proto);
}
function defineProp(obj, name, getter, setter, enumerable) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
}
function toString_1(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function equals(obj1, obj2) {
  if (obj1 == null) {
    return obj2 == null;
  }
  if (obj2 == null) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
    return obj1.equals(obj2);
  }
  if (obj1 !== obj1) {
    return obj2 !== obj2;
  }
  if (typeof obj1 === 'number' && typeof obj2 === 'number') {
    var tmp;
    if (obj1 === obj2) {
      var tmp_0;
      if (obj1 !== 0) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_1 = 1 / obj1;
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = tmp_1 === 1 / obj2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  return obj1 === obj2;
}
function hashCode_0(obj) {
  if (obj == null)
    return 0;
  var typeOf = typeof obj;
  var tmp;
  switch (typeOf) {
    case 'object':
      tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
      break;
    case 'function':
      tmp = getObjectHashCode(obj);
      break;
    case 'number':
      tmp = getNumberHashCode(obj);
      break;
    case 'boolean':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBooleanHashCode(obj);
      break;
    case 'string':
      tmp = getStringHashCode(String(obj));
      break;
    case 'bigint':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBigIntHashCode(obj);
      break;
    case 'symbol':
      tmp = getSymbolHashCode(obj);
      break;
    default:
      tmp = function () {
        throw new Error('Unexpected typeof `' + typeOf + '`');
      }();
      break;
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function getBooleanHashCode(value) {
  return value ? 1231 : 1237;
}
function getStringHashCode(str) {
  var hash = 0;
  var length = str.length;
  var inductionVariable = 0;
  var last = length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      var code = str.charCodeAt(i);
      hash = imul_0(hash, 31) + code | 0;
    }
     while (!(i === last));
  return hash;
}
function getBigIntHashCode(value) {
  var shiftNumber = BigInt(32);
  var mask = BigInt(4.294967295E9);
  var bigNumber = abs(value);
  var hashCode = 0;
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (value < 0) {
    tmp = -1;
  } else {
    tmp = 1;
  }
  var signum = tmp;
  $l$loop: while (true) {
    // Inline function 'kotlin.js.internal.isZero' call
    if (!!(bigNumber == 0)) {
      break $l$loop;
    }
    // Inline function 'kotlin.js.internal.and' call
    // Inline function 'kotlin.js.jsBitwiseAnd' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.internal.toNumber' call
    var self_0 = bigNumber & mask;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var chunk = Number(self_0);
    hashCode = imul_0(31, hashCode) + chunk | 0;
    // Inline function 'kotlin.js.internal.shr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bigNumber = bigNumber >> shiftNumber;
  }
  return imul_0(hashCode, signum);
}
function getSymbolHashCode(value) {
  var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
  var cachedHashCode = hashCodeMap.get(value);
  if (cachedHashCode !== VOID)
    return cachedHashCode;
  var hash = calculateRandomHash();
  hashCodeMap.set(value, hash);
  return hash;
}
function symbolIsSharable(symbol) {
  return Symbol.keyFor(symbol) != VOID;
}
function getSymbolMap() {
  if (symbolMap === VOID) {
    symbolMap = new Map();
  }
  return symbolMap;
}
function getSymbolWeakMap() {
  if (symbolWeakMap === VOID) {
    symbolWeakMap = new WeakMap();
  }
  return symbolWeakMap;
}
var symbolMap;
var symbolWeakMap;
function unboxIntrinsic(x) {
  // Inline function 'kotlin.error' call
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function defineMessage(message, cause) {
  var tmp;
  if (isUndefined(message)) {
    var tmp_0;
    if (isUndefined(cause)) {
      tmp_0 = message;
    } else {
      var tmp1_elvis_lhs = cause == null ? null : cause.toString();
      tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = message == null ? VOID : message;
  }
  return tmp;
}
function isUndefined(value) {
  return value === VOID;
}
function extendThrowable(this_, message, cause) {
  defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
  defineFieldOnInstance(this_, 'cause', cause);
  defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
}
function defineFieldOnInstance(this_, name, value) {
  Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
}
function noWhenBranchMatchedException() {
  throw NoWhenBranchMatchedException_init_$Create$();
}
function THROW_NPE() {
  throw NullPointerException_init_$Create$();
}
function THROW_CCE() {
  throw ClassCastException_init_$Create$();
}
function ensureNotNull(v) {
  var tmp;
  if (v == null) {
    THROW_NPE();
  } else {
    tmp = v;
  }
  return tmp;
}
function jsGenerateInterfaceSymbol() {
  return generateInterfaceSymbolById();
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
}
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  var prototype = ctor.prototype;
  if (!(interfaces == null)) {
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      Object.assign(prototype, i.prototype);
      prototype[i.Symbol] = true;
    }
  }
  if (kind === 'interface') {
    ctor.Symbol = generateInterfaceSymbolById();
  }
}
function generateInterfaceSymbolById() {
  return '#__interface_' + generateInterfaceId();
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'interface';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function numberToInt(a) {
  var tmp;
  if (a instanceof Long) {
    tmp = convertToInt(a);
  } else {
    tmp = doubleToInt(a);
  }
  return tmp;
}
function doubleToInt(a) {
  var tmp;
  if (a > 2147483647) {
    tmp = 2147483647;
  } else if (a < -2147483648) {
    tmp = -2147483648;
  } else {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    tmp = a | 0;
  }
  return tmp;
}
function numberRangeToNumber(start, endInclusive) {
  return new IntRange(start, endInclusive);
}
function get_propertyRefClassMetadataCache() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return propertyRefClassMetadataCache;
}
var propertyRefClassMetadataCache;
function metadataObject() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
}
function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  getter.get = getter;
  getter.set = setter;
  getter.callableName = name;
  // Inline function 'kotlin.js.unsafeCast' call
  return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
}
function getPropertyRefClass(obj, metadata, superType) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  obj.$metadata$ = metadata;
  obj.constructor = obj;
  var symbol = superType.Symbol;
  if (symbol != null) {
    // Inline function 'kotlin.js.asDynamic' call
    obj[symbol] = true;
  }
  Object.assign(obj, superType.prototype);
  return obj;
}
function getKPropMetadata(paramCount, setter) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
}
var properties_initialized_reflectRuntime_kt_inkhwd;
function _init_properties_reflectRuntime_kt__5r4uu3() {
  if (!properties_initialized_reflectRuntime_kt_inkhwd) {
    properties_initialized_reflectRuntime_kt_inkhwd = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
  }
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function isInterface(obj, iface) {
  return obj[iface.Symbol] === true;
}
function isArray(obj) {
  var tmp;
  if (isJsArray(obj)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = !obj.$type$;
  } else {
    tmp = false;
  }
  return tmp;
}
function isNumber(a) {
  var tmp;
  if (typeof a === 'number') {
    tmp = true;
  } else {
    tmp = a instanceof Long;
  }
  return tmp;
}
function isComparable(value) {
  var type = typeof value;
  return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
}
function isCharSequence(value) {
  return typeof value === 'string' || isInterface(value, CharSequence);
}
function isBooleanArray(a) {
  return isJsArray(a) && a.$type$ === 'BooleanArray';
}
function isByteArray(a) {
  // Inline function 'kotlin.js.jsInstanceOf' call
  return a instanceof Int8Array;
}
function isShortArray(a) {
  // Inline function 'kotlin.js.jsInstanceOf' call
  return a instanceof Int16Array;
}
function isCharArray(a) {
  var tmp;
  // Inline function 'kotlin.js.jsInstanceOf' call
  if (a instanceof Uint16Array) {
    tmp = a.$type$ === 'CharArray';
  } else {
    tmp = false;
  }
  return tmp;
}
function isIntArray(a) {
  // Inline function 'kotlin.js.jsInstanceOf' call
  return a instanceof Int32Array;
}
function isFloatArray(a) {
  // Inline function 'kotlin.js.jsInstanceOf' call
  return a instanceof Float32Array;
}
function isDoubleArray(a) {
  // Inline function 'kotlin.js.jsInstanceOf' call
  return a instanceof Float64Array;
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
function asList(_this__u8e3s4) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return new ArrayList(_this__u8e3s4);
}
function contentEquals(_this__u8e3s4, other) {
  return contentEqualsInternal(_this__u8e3s4, other);
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return fillFrom(_this__u8e3s4, new Int32Array(newSize));
}
function contentHashCode(_this__u8e3s4) {
  return contentHashCodeInternal(_this__u8e3s4);
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().r1_1, ch);
  var diff = ch - Digit_getInstance().r1_1[index] | 0;
  return diff < 10 ? diff : -1;
}
function binarySearchRange(array, needle) {
  var bottom = 0;
  var top = array.length - 1 | 0;
  var middle = -1;
  var value = 0;
  while (bottom <= top) {
    middle = (bottom + top | 0) / 2 | 0;
    value = array[middle];
    if (needle > value)
      bottom = middle + 1 | 0;
    else if (needle === value)
      return middle;
    else
      top = middle - 1 | 0;
  }
  return middle - (needle < value ? 1 : 0) | 0;
}
function Digit() {
  Digit_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.r1_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
}
var Digit_instance;
function Digit_getInstance() {
  if (Digit_instance == null)
    new Digit();
  return Digit_instance;
}
function isWhitespaceImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
}
function Comparator() {
}
function isNaN_0(_this__u8e3s4) {
  return !(_this__u8e3s4 === _this__u8e3s4);
}
function takeHighestOneBit(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 === 0) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
  }
  return tmp;
}
function Unit() {
}
protoOf(Unit).toString = function () {
  return 'kotlin.Unit';
};
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function collectionToArray(collection) {
  return collectionToArrayCommonImpl(collection);
}
function listOf(element) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = [element];
  return new ArrayList(tmp$ret$0);
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function mapOf(pair) {
  return hashMapOf([pair]);
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function copyToArray(collection) {
  var tmp;
  // Inline function 'kotlin.js.asDynamic' call
  if (collection.toArray !== undefined) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = collection.toArray();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collectionToArray(collection);
  }
  return tmp;
}
function collectionsSort(list, comparator) {
  if (list.h() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.s1(i, array[i]);
    }
     while (inductionVariable < last);
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).o = function (elements) {
  this.t1();
  var modified = false;
  var _iterator__ex2g4s = elements.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (this.l(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).t1 = function () {
};
function IteratorImpl($outer) {
  this.w1_1 = $outer;
  this.u1_1 = 0;
  this.v1_1 = -1;
}
protoOf(IteratorImpl).f = function () {
  return this.u1_1 < this.w1_1.h();
};
protoOf(IteratorImpl).g = function () {
  if (!this.f())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.u1_1;
  this.u1_1 = _unary__edvuaz + 1 | 0;
  tmp.v1_1 = _unary__edvuaz;
  return this.w1_1.n(this.v1_1);
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.x1_1 = 0;
}
protoOf(AbstractMutableList).l = function (element) {
  this.t1();
  this.y1(this.h(), element);
  return true;
};
protoOf(AbstractMutableList).e = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).u = function (element) {
  return this.a2(element) >= 0;
};
protoOf(AbstractMutableList).a2 = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.e();
    while (_iterator__ex2g4s.f()) {
      var item = _iterator__ex2g4s.g();
      if (equals(item, element)) {
        tmp$ret$0 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0;
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_3.c2(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_3.d2(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.g2_1 = null;
  this.h2_1 = null;
}
protoOf(AbstractMutableMap).i2 = function () {
  return new HashMapKeysDefault(this);
};
protoOf(AbstractMutableMap).j2 = function () {
  return new HashMapValuesDefault(this);
};
protoOf(AbstractMutableMap).b1 = function () {
  var tmp0_elvis_lhs = this.g2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.i2();
    this.g2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).c1 = function () {
  var tmp0_elvis_lhs = this.h2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.j2();
    this.h2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).t1 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_5.o2(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_5.p2(this);
};
function arrayOfUninitializedElements(capacity) {
  // Inline function 'kotlin.require' call
  if (!(capacity >= 0)) {
    var message = 'capacity must be non-negative.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(capacity);
}
function resetRange(_this__u8e3s4, fromIndex, toIndex) {
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(null, fromIndex, toIndex);
}
function copyOfUninitializedElements(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return copyOf_0(_this__u8e3s4, newSize);
}
function Companion_1() {
  Companion_instance_1 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  this_0.k_1 = true;
  tmp.q2_1 = this_0;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  if (Companion_instance_1 == null)
    new Companion_1();
  return Companion_instance_1;
}
function ArrayList_init_$Init$($this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$() {
  return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_0(initialCapacity, $this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  // Inline function 'kotlin.require' call
  if (!(initialCapacity >= 0)) {
    var message = 'Negative initial capacity: ' + initialCapacity;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function ArrayList_init_$Create$_0(initialCapacity) {
  return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_1(elements, $this) {
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$0 = copyToArray(elements);
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$_1(elements) {
  return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
}
function increaseLength($this, amount) {
  var previous = $this.h();
  // Inline function 'kotlin.js.asDynamic' call
  $this.j_1.length = $this.h() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_3.r2(index, $this.h());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_3.s2(index, $this.h());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_1();
  AbstractMutableList.call(this);
  this.j_1 = array;
  this.k_1 = false;
}
protoOf(ArrayList).h = function () {
  return this.j_1.length;
};
protoOf(ArrayList).n = function (index) {
  return this.j_1[rangeCheck(this, index)];
};
protoOf(ArrayList).s1 = function (index, element) {
  this.t1();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.j_1[index];
  this.j_1[index] = element;
  return this_0;
};
protoOf(ArrayList).l = function (element) {
  this.t1();
  // Inline function 'kotlin.js.asDynamic' call
  this.j_1.push(element);
  this.x1_1 = this.x1_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).y1 = function (index, element) {
  this.t1();
  // Inline function 'kotlin.js.asDynamic' call
  this.j_1.splice(insertionRangeCheck(this, index), 0, element);
  this.x1_1 = this.x1_1 + 1 | 0;
};
protoOf(ArrayList).o = function (elements) {
  this.t1();
  if (elements.m())
    return false;
  var offset = increaseLength(this, elements.h());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = elements.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    this.j_1[offset + index_0 | 0] = item;
  }
  this.x1_1 = this.x1_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).z1 = function (index) {
  this.t1();
  rangeCheck(this, index);
  this.x1_1 = this.x1_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_0(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.j_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.j_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).a2 = function (element) {
  return indexOf(this.j_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.j_1);
};
protoOf(ArrayList).t2 = function () {
  return [].slice.call(this.j_1);
};
protoOf(ArrayList).toArray = function () {
  return this.t2();
};
protoOf(ArrayList).t1 = function () {
  if (this.k_1)
    throw UnsupportedOperationException_init_$Create$();
};
var _stableSortingIsSupported;
function sortArrayWith(array, comparator) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArrayWith$lambda(comparator);
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), comparator);
  }
}
function getStableSortingIsSupported() {
  var tmp0_safe_receiver = _stableSortingIsSupported;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  _stableSortingIsSupported = false;
  // Inline function 'kotlin.js.unsafeCast' call
  var array = [];
  var inductionVariable = 0;
  if (inductionVariable < 600)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      array.push(index);
    }
     while (inductionVariable < 600);
  var comparison = getStableSortingIsSupported$lambda;
  // Inline function 'kotlin.js.asDynamic' call
  array.sort(comparison);
  var inductionVariable_0 = 1;
  var last = array.length;
  if (inductionVariable_0 < last)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var a = array[index_0 - 1 | 0];
      var b = array[index_0];
      if ((a & 3) === (b & 3) && a >= b)
        return false;
    }
     while (inductionVariable_0 < last);
  _stableSortingIsSupported = true;
  return true;
}
function mergeSort(array, start, endInclusive, comparator) {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = array.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var buffer = Array(size);
  var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
  if (!(result === array)) {
    var inductionVariable = start;
    if (inductionVariable <= endInclusive)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = result[i];
      }
       while (!(i === endInclusive));
  }
}
function mergeSort_0(array, buffer, start, end, comparator) {
  if (start === end) {
    return array;
  }
  var median = (start + end | 0) / 2 | 0;
  var left = mergeSort_0(array, buffer, start, median, comparator);
  var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
  var target = left === buffer ? array : buffer;
  var leftIndex = start;
  var rightIndex = median + 1 | 0;
  var inductionVariable = start;
  if (inductionVariable <= end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (leftIndex <= median && rightIndex <= end) {
        var leftValue = left[leftIndex];
        var rightValue = right[rightIndex];
        if (comparator.compare(leftValue, rightValue) <= 0) {
          target[i] = leftValue;
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = rightValue;
          rightIndex = rightIndex + 1 | 0;
        }
      } else if (leftIndex <= median) {
        target[i] = left[leftIndex];
        leftIndex = leftIndex + 1 | 0;
      } else {
        target[i] = right[rightIndex];
        rightIndex = rightIndex + 1 | 0;
      }
    }
     while (!(i === end));
  return target;
}
function sortArrayWith$lambda($comparator) {
  return function (a, b) {
    return $comparator.compare(a, b);
  };
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.y2_1 = internalMap;
  return $this;
}
function HashMap_init_$Init$_0($this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashMap_init_$Create$() {
  return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function HashMap_init_$Create$_0(initialCapacity) {
  return HashMap_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashMap)));
}
protoOf(HashMap).y = function (key) {
  return this.y2_1.a3(key);
};
protoOf(HashMap).z = function (value) {
  return this.y2_1.z(value);
};
protoOf(HashMap).i2 = function () {
  return new HashMapKeys(this.y2_1);
};
protoOf(HashMap).j2 = function () {
  return new HashMapValues(this.y2_1);
};
protoOf(HashMap).d1 = function () {
  var tmp0_elvis_lhs = this.z2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.y2_1);
    this.z2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).a1 = function (key) {
  return this.y2_1.a1(key);
};
protoOf(HashMap).k2 = function (key, value) {
  return this.y2_1.k2(key, value);
};
protoOf(HashMap).h = function () {
  return this.y2_1.h();
};
function HashMap() {
  this.z2_1 = null;
}
function HashMapKeys(backing) {
  AbstractMutableSet.call(this);
  this.b3_1 = backing;
}
protoOf(HashMapKeys).h = function () {
  return this.b3_1.h();
};
protoOf(HashMapKeys).m = function () {
  return this.b3_1.h() === 0;
};
protoOf(HashMapKeys).u = function (element) {
  return this.b3_1.a3(element);
};
protoOf(HashMapKeys).l = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).o = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).e = function () {
  return this.b3_1.c3();
};
protoOf(HashMapKeys).t1 = function () {
  return this.b3_1.d3();
};
function HashMapValues(backing) {
  AbstractMutableCollection.call(this);
  this.e3_1 = backing;
}
protoOf(HashMapValues).h = function () {
  return this.e3_1.h();
};
protoOf(HashMapValues).m = function () {
  return this.e3_1.h() === 0;
};
protoOf(HashMapValues).f3 = function (element) {
  return this.e3_1.z(element);
};
protoOf(HashMapValues).u = function (element) {
  if (!true)
    return false;
  return this.f3(element);
};
protoOf(HashMapValues).g3 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).l = function (element) {
  return this.g3(element);
};
protoOf(HashMapValues).h3 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).o = function (elements) {
  return this.h3(elements);
};
protoOf(HashMapValues).e = function () {
  return this.e3_1.i3();
};
protoOf(HashMapValues).t1 = function () {
  return this.e3_1.d3();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).e = function () {
  return this.k3_1.l3();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.k3_1 = backing;
}
protoOf(HashMapEntrySetBase).h = function () {
  return this.k3_1.h();
};
protoOf(HashMapEntrySetBase).m = function () {
  return this.k3_1.h() === 0;
};
protoOf(HashMapEntrySetBase).m3 = function (element) {
  return this.k3_1.o3(element);
};
protoOf(HashMapEntrySetBase).u = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.m3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).n3 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).l = function (element) {
  return this.n3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).o = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).v = function (elements) {
  return this.k3_1.p3(elements);
};
protoOf(HashMapEntrySetBase).t1 = function () {
  return this.k3_1.d3();
};
function HashMapKeysDefault$iterator$1($entryIterator) {
  this.q3_1 = $entryIterator;
}
protoOf(HashMapKeysDefault$iterator$1).f = function () {
  return this.q3_1.f();
};
protoOf(HashMapKeysDefault$iterator$1).g = function () {
  return this.q3_1.g().w();
};
function HashMapKeysDefault(backingMap) {
  AbstractMutableSet.call(this);
  this.r3_1 = backingMap;
}
protoOf(HashMapKeysDefault).s3 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
};
protoOf(HashMapKeysDefault).l = function (element) {
  return this.s3(element);
};
protoOf(HashMapKeysDefault).a3 = function (element) {
  return this.r3_1.y(element);
};
protoOf(HashMapKeysDefault).u = function (element) {
  if (!true)
    return false;
  return this.a3(element);
};
protoOf(HashMapKeysDefault).e = function () {
  var entryIterator = this.r3_1.d1().e();
  return new HashMapKeysDefault$iterator$1(entryIterator);
};
protoOf(HashMapKeysDefault).h = function () {
  return this.r3_1.h();
};
protoOf(HashMapKeysDefault).t1 = function () {
  return this.r3_1.t1();
};
function HashMapValuesDefault$iterator$1($entryIterator) {
  this.t3_1 = $entryIterator;
}
protoOf(HashMapValuesDefault$iterator$1).f = function () {
  return this.t3_1.f();
};
protoOf(HashMapValuesDefault$iterator$1).g = function () {
  return this.t3_1.g().x();
};
function HashMapValuesDefault(backingMap) {
  AbstractMutableCollection.call(this);
  this.u3_1 = backingMap;
}
protoOf(HashMapValuesDefault).g3 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
};
protoOf(HashMapValuesDefault).l = function (element) {
  return this.g3(element);
};
protoOf(HashMapValuesDefault).f3 = function (element) {
  return this.u3_1.z(element);
};
protoOf(HashMapValuesDefault).u = function (element) {
  if (!true)
    return false;
  return this.f3(element);
};
protoOf(HashMapValuesDefault).e = function () {
  var entryIterator = this.u3_1.d1().e();
  return new HashMapValuesDefault$iterator$1(entryIterator);
};
protoOf(HashMapValuesDefault).h = function () {
  return this.u3_1.h();
};
protoOf(HashMapValuesDefault).t1 = function () {
  return this.u3_1.t1();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.v3_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
function HashSet_init_$Init$_1(elements, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.h()), $this);
  var _iterator__ex2g4s = elements.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    $this.v3_1.k2(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).l = function (element) {
  return this.v3_1.k2(element, true) == null;
};
protoOf(HashSet).u = function (element) {
  return this.v3_1.a3(element);
};
protoOf(HashSet).m = function () {
  return this.v3_1.h() === 0;
};
protoOf(HashSet).e = function () {
  return this.v3_1.c3();
};
protoOf(HashSet).h = function () {
  return this.v3_1.h();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function checkForComodification($this) {
  if (!($this.g4_1.d4_1 === $this.i4_1))
    throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
}
function InternalHashMap_init_$Init$($this) {
  InternalHashMap_init_$Init$_0(8, $this);
  return $this;
}
function InternalHashMap_init_$Create$() {
  return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
  InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_2, initialCapacity)), 2, 0);
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity) {
  return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.w3_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.z3_1.length;
}
function registerModification($this) {
  $this.d4_1 = $this.d4_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.b4_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.b4_1 | 0;
  var gaps = $this.b4_1 - $this.h() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_3.j4(_get_capacity__a9k9f3($this), minCapacity);
    $this.w3_1 = copyOfUninitializedElements($this.w3_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.x3_1;
    tmp.x3_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.y3_1 = copyOf($this.y3_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_2, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.x3_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.x3_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.c4_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.x3_1;
  while (i < $this.b4_1) {
    var hash = $this.y3_1[i];
    if (hash >= 0) {
      $this.w3_1[j] = $this.w3_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.y3_1[j] = hash;
        $this.z3_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.w3_1, j, $this.b4_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.b4_1);
  }
  $this.b4_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.b4_1 > $this.e4_1) {
    compact($this, false);
  }
  $this.z3_1 = new Int32Array(newHashSize);
  $this.c4_1 = computeShift(Companion_instance_2, newHashSize);
  var i = 0;
  while (i < $this.b4_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.w3_1[i]);
  var probesLeft = $this.a4_1;
  while (true) {
    var index = $this.z3_1[hash_0];
    if (index === 0) {
      $this.z3_1[hash_0] = i + 1 | 0;
      $this.y3_1[i] = hash_0;
      return true;
    }
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return false;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findKey($this, key) {
  var hash_0 = hash($this, key);
  var probesLeft = $this.a4_1;
  while (true) {
    var index = $this.z3_1[hash_0];
    if (index === 0)
      return -1;
    if (equals($this.w3_1[index - 1 | 0], key))
      return index - 1 | 0;
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return -1;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findValue($this, value) {
  var i = $this.b4_1;
  $l$loop: while (true) {
    i = i - 1 | 0;
    if (!(i >= 0)) {
      break $l$loop;
    }
    if ($this.y3_1[i] >= 0 && equals(ensureNotNull($this.x3_1)[i], value))
      return i;
  }
  return -1;
}
function addKey($this, key) {
  $this.d3();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost(imul_0($this.a4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.z3_1[hash_0];
      if (index === 0) {
        if ($this.b4_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.b4_1;
        $this.b4_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.w3_1[putIndex] = key;
        $this.y3_1[putIndex] = hash_0;
        $this.z3_1[hash_0] = putIndex + 1 | 0;
        $this.e4_1 = $this.e4_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.a4_1)
          $this.a4_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.w3_1[index - 1 | 0], key)) {
        return -index | 0;
      }
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > tentativeMaxProbeDistance) {
        rehash($this, imul_0(_get_hashSize__tftcho($this), 2));
        continue retry;
      }
      var _unary__edvuaz_0 = hash_0;
      hash_0 = _unary__edvuaz_0 - 1 | 0;
      if (_unary__edvuaz_0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
}
function contentEquals_0($this, other) {
  return $this.e4_1 === other.h() && $this.p3(other.d1());
}
function Companion_2() {
  this.k4_1 = -1640531527;
  this.l4_1 = 8;
  this.m4_1 = 2;
  this.n4_1 = -1;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  return Companion_instance_2;
}
function Itr(map) {
  this.o4_1 = map;
  this.p4_1 = 0;
  this.q4_1 = -1;
  this.r4_1 = this.o4_1.d4_1;
  this.s4();
}
protoOf(Itr).s4 = function () {
  while (this.p4_1 < this.o4_1.b4_1 && this.o4_1.y3_1[this.p4_1] < 0) {
    this.p4_1 = this.p4_1 + 1 | 0;
  }
};
protoOf(Itr).f = function () {
  return this.p4_1 < this.o4_1.b4_1;
};
protoOf(Itr).t4 = function () {
  if (!(this.o4_1.d4_1 === this.r4_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).g = function () {
  this.t4();
  if (this.p4_1 >= this.o4_1.b4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.p4_1;
  this.p4_1 = _unary__edvuaz + 1 | 0;
  tmp.q4_1 = _unary__edvuaz;
  var result = this.o4_1.w3_1[this.q4_1];
  this.s4();
  return result;
};
function ValuesItr(map) {
  Itr.call(this, map);
}
protoOf(ValuesItr).g = function () {
  this.t4();
  if (this.p4_1 >= this.o4_1.b4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.p4_1;
  this.p4_1 = _unary__edvuaz + 1 | 0;
  tmp.q4_1 = _unary__edvuaz;
  var result = ensureNotNull(this.o4_1.x3_1)[this.q4_1];
  this.s4();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).g = function () {
  this.t4();
  if (this.p4_1 >= this.o4_1.b4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.p4_1;
  this.p4_1 = _unary__edvuaz + 1 | 0;
  tmp.q4_1 = _unary__edvuaz;
  var result = new EntryRef(this.o4_1, this.q4_1);
  this.s4();
  return result;
};
protoOf(EntriesItr).g5 = function () {
  if (this.p4_1 >= this.o4_1.b4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.p4_1;
  this.p4_1 = _unary__edvuaz + 1 | 0;
  tmp.q4_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.o4_1.w3_1[this.q4_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.o4_1.x3_1)[this.q4_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.s4();
  return result;
};
protoOf(EntriesItr).h5 = function (sb) {
  if (this.p4_1 >= this.o4_1.b4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.p4_1;
  this.p4_1 = _unary__edvuaz + 1 | 0;
  tmp.q4_1 = _unary__edvuaz;
  var key = this.o4_1.w3_1[this.q4_1];
  if (equals(key, this.o4_1))
    sb.k5('(this Map)');
  else
    sb.j5(key);
  sb.l5(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.o4_1.x3_1)[this.q4_1];
  if (equals(value, this.o4_1))
    sb.k5('(this Map)');
  else
    sb.j5(value);
  this.s4();
};
function EntryRef(map, index) {
  this.g4_1 = map;
  this.h4_1 = index;
  this.i4_1 = this.g4_1.d4_1;
}
protoOf(EntryRef).w = function () {
  checkForComodification(this);
  return this.g4_1.w3_1[this.h4_1];
};
protoOf(EntryRef).x = function () {
  checkForComodification(this);
  return ensureNotNull(this.g4_1.x3_1)[this.h4_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.w(), this.w());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.x(), this.x());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.w();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.x();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.w()) + '=' + toString_0(this.x());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.w3_1 = keysArray;
  this.x3_1 = valuesArray;
  this.y3_1 = presenceArray;
  this.z3_1 = hashArray;
  this.a4_1 = maxProbeDistance;
  this.b4_1 = length;
  this.c4_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
  this.d4_1 = 0;
  this.e4_1 = 0;
  this.f4_1 = false;
}
protoOf(InternalHashMap).h = function () {
  return this.e4_1;
};
protoOf(InternalHashMap).z = function (value) {
  return findValue(this, value) >= 0;
};
protoOf(InternalHashMap).a1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.x3_1)[index];
};
protoOf(InternalHashMap).a3 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).k2 = function (key, value) {
  var index = addKey(this, key);
  var valuesArray = allocateValuesArray(this);
  if (index < 0) {
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    valuesArray[(-index | 0) - 1 | 0] = value;
    return oldValue;
  } else {
    valuesArray[index] = value;
    return null;
  }
};
protoOf(InternalHashMap).equals = function (other) {
  var tmp;
  if (other === this) {
    tmp = true;
  } else {
    var tmp_0;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp_0 = contentEquals_0(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.l3();
  while (it.f()) {
    result = result + it.g5() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.e4_1, 3) | 0);
  sb.k5('{');
  var i = 0;
  var it = this.l3();
  while (it.f()) {
    if (i > 0) {
      sb.k5(', ');
    }
    it.h5(sb);
    i = i + 1 | 0;
  }
  sb.k5('}');
  return sb.toString();
};
protoOf(InternalHashMap).d3 = function () {
  if (this.f4_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).o3 = function (entry) {
  var index = findKey(this, entry.w());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.x3_1)[index], entry.x());
};
protoOf(InternalHashMap).m5 = function (entry) {
  return this.o3(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).c3 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).i3 = function () {
  return new ValuesItr(this);
};
protoOf(InternalHashMap).l3 = function () {
  return new EntriesItr(this);
};
function InternalMap() {
}
function LinkedHashMap_init_$Init$($this) {
  HashMap_init_$Init$_0($this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$() {
  return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
  HashMap_init_$Init$_2(initialCapacity, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_0(initialCapacity) {
  return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
}
protoOf(LinkedHashMap).t1 = function () {
  return this.y2_1.d3();
};
function LinkedHashMap() {
}
function LinkedHashSet_init_$Init$($this) {
  HashSet_init_$Init$_0($this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$() {
  return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_0(elements, $this) {
  HashSet_init_$Init$_1(elements, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$_0(elements) {
  return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).t1 = function () {
  return this.v3_1.d3();
};
function LinkedHashSet() {
}
function UnsupportedOperationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$() {
  var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$);
  return tmp;
}
function UnsupportedOperationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$_0(message) {
  var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
  return tmp;
}
function UnsupportedOperationException() {
  captureStack(this, UnsupportedOperationException);
}
function IllegalStateException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$() {
  var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$);
  return tmp;
}
function IllegalStateException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$_0(message) {
  var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$_0);
  return tmp;
}
function IllegalStateException() {
  captureStack(this, IllegalStateException);
}
function IllegalArgumentException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$() {
  var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$);
  return tmp;
}
function IllegalArgumentException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$_0(message) {
  var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$_0);
  return tmp;
}
function IllegalArgumentException() {
  captureStack(this, IllegalArgumentException);
}
function RuntimeException_init_$Init$($this) {
  Exception_init_$Init$($this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$() {
  var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$);
  return tmp;
}
function RuntimeException_init_$Init$_0(message, $this) {
  Exception_init_$Init$_0(message, $this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$_0(message) {
  var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$_0);
  return tmp;
}
function RuntimeException() {
  captureStack(this, RuntimeException);
}
function Exception_init_$Init$($this) {
  extendThrowable($this);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$() {
  var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$);
  return tmp;
}
function Exception_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$_0(message) {
  var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$_0);
  return tmp;
}
function Exception() {
  captureStack(this, Exception);
}
function NoSuchElementException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$() {
  var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$);
  return tmp;
}
function NoSuchElementException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$_0(message) {
  var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$_0);
  return tmp;
}
function NoSuchElementException() {
  captureStack(this, NoSuchElementException);
}
function IndexOutOfBoundsException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$() {
  var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
  return tmp;
}
function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$_0(message) {
  var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
  return tmp;
}
function IndexOutOfBoundsException() {
  captureStack(this, IndexOutOfBoundsException);
}
function ConcurrentModificationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$() {
  var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$);
  return tmp;
}
function ConcurrentModificationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$_0(message) {
  var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
  return tmp;
}
function ConcurrentModificationException() {
  captureStack(this, ConcurrentModificationException);
}
function ArithmeticException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$() {
  var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$);
  return tmp;
}
function ArithmeticException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$_0(message) {
  var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$_0);
  return tmp;
}
function ArithmeticException() {
  captureStack(this, ArithmeticException);
}
function NumberFormatException_init_$Init$($this) {
  IllegalArgumentException_init_$Init$($this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$() {
  var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$);
  return tmp;
}
function NumberFormatException_init_$Init$_0(message, $this) {
  IllegalArgumentException_init_$Init$_0(message, $this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$_0(message) {
  var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$_0);
  return tmp;
}
function NumberFormatException() {
  captureStack(this, NumberFormatException);
}
function NoWhenBranchMatchedException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoWhenBranchMatchedException.call($this);
  return $this;
}
function NoWhenBranchMatchedException_init_$Create$() {
  var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
  captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
  return tmp;
}
function NoWhenBranchMatchedException() {
  captureStack(this, NoWhenBranchMatchedException);
}
function NullPointerException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NullPointerException.call($this);
  return $this;
}
function NullPointerException_init_$Create$() {
  var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
  captureStack(tmp, NullPointerException_init_$Create$);
  return tmp;
}
function NullPointerException() {
  captureStack(this, NullPointerException);
}
function ClassCastException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ClassCastException.call($this);
  return $this;
}
function ClassCastException_init_$Create$() {
  var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
  captureStack(tmp, ClassCastException_init_$Create$);
  return tmp;
}
function ClassCastException() {
  captureStack(this, ClassCastException);
}
function lazy(mode, initializer) {
  return new UnsafeLazyImpl(initializer);
}
function lazy_0(initializer) {
  return new UnsafeLazyImpl(initializer);
}
function fillFrom(src, dst) {
  var srcLen = src.length;
  var dstLen = dst.length;
  var index = 0;
  // Inline function 'kotlin.js.unsafeCast' call
  var arr = dst;
  while (index < srcLen && index < dstLen) {
    var tmp = index;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    arr[tmp] = src[_unary__edvuaz];
  }
  return dst;
}
function arrayCopyResize(source, newSize, defaultValue) {
  // Inline function 'kotlin.js.unsafeCast' call
  var result = source.slice(0, newSize);
  // Inline function 'kotlin.copyArrayType' call
  if (source.$type$ !== undefined) {
    result.$type$ = source.$type$;
  }
  var index = source.length;
  if (newSize > index) {
    // Inline function 'kotlin.js.asDynamic' call
    result.length = newSize;
    while (index < newSize) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = defaultValue;
    }
  }
  return result;
}
function round(x) {
  if (!(x % 0.5 === 0.0)) {
    return Math.round(x);
  }
  // Inline function 'kotlin.math.floor' call
  var floor = Math.floor(x);
  var tmp;
  if (floor % 2 === 0.0) {
    tmp = floor;
  } else {
    // Inline function 'kotlin.math.ceil' call
    tmp = Math.ceil(x);
  }
  return tmp;
}
function roundToInt(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4)) {
    throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
  } else if (_this__u8e3s4 > 2147483647) {
    tmp = 2147483647;
  } else if (_this__u8e3s4 < -2147483648) {
    tmp = -2147483648;
  } else {
    tmp = numberToInt(Math.round(_this__u8e3s4));
  }
  return tmp;
}
function roundToLong(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4)) {
    throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
  } else if (_this__u8e3s4 > toNumber(new Long(-1, 2147483647))) {
    tmp = new Long(-1, 2147483647);
  } else if (_this__u8e3s4 < toNumber(new Long(0, -2147483648))) {
    tmp = new Long(0, -2147483648);
  } else {
    tmp = numberToLong(Math.round(_this__u8e3s4));
  }
  return tmp;
}
var INV_2_26;
var INV_2_53;
function defaultPlatformRandom() {
  _init_properties_PlatformRandom_kt__6kjv62();
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
  return Random_1(tmp$ret$0);
}
var properties_initialized_PlatformRandom_kt_uibhw8;
function _init_properties_PlatformRandom_kt__6kjv62() {
  if (!properties_initialized_PlatformRandom_kt_uibhw8) {
    properties_initialized_PlatformRandom_kt_uibhw8 = true;
    // Inline function 'kotlin.math.pow' call
    INV_2_26 = Math.pow(2.0, -26);
    // Inline function 'kotlin.math.pow' call
    INV_2_53 = Math.pow(2.0, -53);
  }
}
function KClass() {
}
function PrimitiveKClassImpl(jClass, givenSimpleName, isInstanceFunction) {
  KClassImpl.call(this);
  this.x5_1 = jClass;
  this.y5_1 = givenSimpleName;
  this.z5_1 = isInstanceFunction;
}
protoOf(PrimitiveKClassImpl).a6 = function () {
  return this.x5_1;
};
protoOf(PrimitiveKClassImpl).equals = function (other) {
  if (!(other instanceof PrimitiveKClassImpl))
    return false;
  return protoOf(KClassImpl).equals.call(this, other) && this.y5_1 === other.y5_1;
};
protoOf(PrimitiveKClassImpl).w5 = function () {
  return this.y5_1;
};
function KClassImpl() {
}
protoOf(KClassImpl).equals = function (other) {
  var tmp;
  if (other instanceof NothingKClassImpl) {
    tmp = false;
  } else {
    if (other instanceof KClassImpl) {
      tmp = equals(this.a6(), other.a6());
    } else {
      tmp = false;
    }
  }
  return tmp;
};
protoOf(KClassImpl).hashCode = function () {
  var tmp0_safe_receiver = this.w5();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
};
protoOf(KClassImpl).toString = function () {
  return 'class ' + this.w5();
};
function NothingKClassImpl() {
  NothingKClassImpl_instance = this;
  KClassImpl.call(this);
  this.b6_1 = 'Nothing';
}
protoOf(NothingKClassImpl).w5 = function () {
  return this.b6_1;
};
protoOf(NothingKClassImpl).a6 = function () {
  throw UnsupportedOperationException_init_$Create$_0("There's no native JS class for Nothing type");
};
protoOf(NothingKClassImpl).equals = function (other) {
  return other === this;
};
protoOf(NothingKClassImpl).hashCode = function () {
  return 0;
};
var NothingKClassImpl_instance;
function NothingKClassImpl_getInstance() {
  if (NothingKClassImpl_instance == null)
    new NothingKClassImpl();
  return NothingKClassImpl_instance;
}
function SimpleKClassImpl(jClass) {
  KClassImpl.call(this);
  this.c6_1 = jClass;
  var tmp = this;
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_safe_receiver = this.c6_1.$metadata$;
  // Inline function 'kotlin.js.unsafeCast' call
  tmp.d6_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.simpleName;
}
protoOf(SimpleKClassImpl).a6 = function () {
  return this.c6_1;
};
protoOf(SimpleKClassImpl).w5 = function () {
  return this.d6_1;
};
function KProperty1() {
}
function get_functionClasses() {
  _init_properties_primitives_kt__3fums4();
  return functionClasses;
}
var functionClasses;
function PrimitiveClasses$anyClass$lambda(it) {
  return !(it == null);
}
function PrimitiveClasses$numberClass$lambda(it) {
  return isNumber(it);
}
function PrimitiveClasses$booleanClass$lambda(it) {
  return !(it == null) ? typeof it === 'boolean' : false;
}
function PrimitiveClasses$byteClass$lambda(it) {
  return !(it == null) ? typeof it === 'number' : false;
}
function PrimitiveClasses$shortClass$lambda(it) {
  return !(it == null) ? typeof it === 'number' : false;
}
function PrimitiveClasses$intClass$lambda(it) {
  return !(it == null) ? typeof it === 'number' : false;
}
function PrimitiveClasses$longClass$lambda(it) {
  return it instanceof Long;
}
function PrimitiveClasses$floatClass$lambda(it) {
  return !(it == null) ? typeof it === 'number' : false;
}
function PrimitiveClasses$doubleClass$lambda(it) {
  return !(it == null) ? typeof it === 'number' : false;
}
function PrimitiveClasses$arrayClass$lambda(it) {
  return !(it == null) ? isArray(it) : false;
}
function PrimitiveClasses$stringClass$lambda(it) {
  return !(it == null) ? typeof it === 'string' : false;
}
function PrimitiveClasses$throwableClass$lambda(it) {
  return it instanceof Error;
}
function PrimitiveClasses$booleanArrayClass$lambda(it) {
  return !(it == null) ? isBooleanArray(it) : false;
}
function PrimitiveClasses$charArrayClass$lambda(it) {
  return !(it == null) ? isCharArray(it) : false;
}
function PrimitiveClasses$byteArrayClass$lambda(it) {
  return !(it == null) ? isByteArray(it) : false;
}
function PrimitiveClasses$shortArrayClass$lambda(it) {
  return !(it == null) ? isShortArray(it) : false;
}
function PrimitiveClasses$intArrayClass$lambda(it) {
  return !(it == null) ? isIntArray(it) : false;
}
function PrimitiveClasses$floatArrayClass$lambda(it) {
  return !(it == null) ? isFloatArray(it) : false;
}
function PrimitiveClasses$doubleArrayClass$lambda(it) {
  return !(it == null) ? isDoubleArray(it) : false;
}
function PrimitiveClasses$functionClass$lambda($arity) {
  return function (it) {
    var tmp;
    if (typeof it === 'function') {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = it.length === $arity;
    } else {
      tmp = false;
    }
    return tmp;
  };
}
function PrimitiveClasses() {
  PrimitiveClasses_instance = this;
  var tmp = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_0 = Object;
  tmp.anyClass = new PrimitiveKClassImpl(tmp_0, 'Any', PrimitiveClasses$anyClass$lambda);
  var tmp_1 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_2 = Number;
  tmp_1.numberClass = new PrimitiveKClassImpl(tmp_2, 'Number', PrimitiveClasses$numberClass$lambda);
  this.nothingClass = NothingKClassImpl_getInstance();
  var tmp_3 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_4 = Boolean;
  tmp_3.booleanClass = new PrimitiveKClassImpl(tmp_4, 'Boolean', PrimitiveClasses$booleanClass$lambda);
  var tmp_5 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_6 = Number;
  tmp_5.byteClass = new PrimitiveKClassImpl(tmp_6, 'Byte', PrimitiveClasses$byteClass$lambda);
  var tmp_7 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_8 = Number;
  tmp_7.shortClass = new PrimitiveKClassImpl(tmp_8, 'Short', PrimitiveClasses$shortClass$lambda);
  var tmp_9 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_10 = Number;
  tmp_9.intClass = new PrimitiveKClassImpl(tmp_10, 'Int', PrimitiveClasses$intClass$lambda);
  var tmp_11 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_12 = typeof BigInt === 'undefined' ? VOID : BigInt;
  tmp_11.longClass = new PrimitiveKClassImpl(tmp_12, 'Long', PrimitiveClasses$longClass$lambda);
  var tmp_13 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_14 = Number;
  tmp_13.floatClass = new PrimitiveKClassImpl(tmp_14, 'Float', PrimitiveClasses$floatClass$lambda);
  var tmp_15 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_16 = Number;
  tmp_15.doubleClass = new PrimitiveKClassImpl(tmp_16, 'Double', PrimitiveClasses$doubleClass$lambda);
  var tmp_17 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_18 = Array;
  tmp_17.arrayClass = new PrimitiveKClassImpl(tmp_18, 'Array', PrimitiveClasses$arrayClass$lambda);
  var tmp_19 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_20 = String;
  tmp_19.stringClass = new PrimitiveKClassImpl(tmp_20, 'String', PrimitiveClasses$stringClass$lambda);
  var tmp_21 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_22 = Error;
  tmp_21.throwableClass = new PrimitiveKClassImpl(tmp_22, 'Throwable', PrimitiveClasses$throwableClass$lambda);
  var tmp_23 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_24 = Array;
  tmp_23.booleanArrayClass = new PrimitiveKClassImpl(tmp_24, 'BooleanArray', PrimitiveClasses$booleanArrayClass$lambda);
  var tmp_25 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_26 = Uint16Array;
  tmp_25.charArrayClass = new PrimitiveKClassImpl(tmp_26, 'CharArray', PrimitiveClasses$charArrayClass$lambda);
  var tmp_27 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_28 = Int8Array;
  tmp_27.byteArrayClass = new PrimitiveKClassImpl(tmp_28, 'ByteArray', PrimitiveClasses$byteArrayClass$lambda);
  var tmp_29 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_30 = Int16Array;
  tmp_29.shortArrayClass = new PrimitiveKClassImpl(tmp_30, 'ShortArray', PrimitiveClasses$shortArrayClass$lambda);
  var tmp_31 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_32 = Int32Array;
  tmp_31.intArrayClass = new PrimitiveKClassImpl(tmp_32, 'IntArray', PrimitiveClasses$intArrayClass$lambda);
  var tmp_33 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_34 = Float32Array;
  tmp_33.floatArrayClass = new PrimitiveKClassImpl(tmp_34, 'FloatArray', PrimitiveClasses$floatArrayClass$lambda);
  var tmp_35 = this;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp_36 = Float64Array;
  tmp_35.doubleArrayClass = new PrimitiveKClassImpl(tmp_36, 'DoubleArray', PrimitiveClasses$doubleArrayClass$lambda);
}
protoOf(PrimitiveClasses).e6 = function () {
  return this.anyClass;
};
protoOf(PrimitiveClasses).f6 = function () {
  return this.numberClass;
};
protoOf(PrimitiveClasses).g6 = function () {
  return this.nothingClass;
};
protoOf(PrimitiveClasses).h6 = function () {
  return this.booleanClass;
};
protoOf(PrimitiveClasses).i6 = function () {
  return this.byteClass;
};
protoOf(PrimitiveClasses).j6 = function () {
  return this.shortClass;
};
protoOf(PrimitiveClasses).k6 = function () {
  return this.intClass;
};
protoOf(PrimitiveClasses).l6 = function () {
  return this.longClass;
};
protoOf(PrimitiveClasses).m6 = function () {
  return this.floatClass;
};
protoOf(PrimitiveClasses).n6 = function () {
  return this.doubleClass;
};
protoOf(PrimitiveClasses).o6 = function () {
  return this.arrayClass;
};
protoOf(PrimitiveClasses).p6 = function () {
  return this.stringClass;
};
protoOf(PrimitiveClasses).q6 = function () {
  return this.throwableClass;
};
protoOf(PrimitiveClasses).r6 = function () {
  return this.booleanArrayClass;
};
protoOf(PrimitiveClasses).s6 = function () {
  return this.charArrayClass;
};
protoOf(PrimitiveClasses).t6 = function () {
  return this.byteArrayClass;
};
protoOf(PrimitiveClasses).u6 = function () {
  return this.shortArrayClass;
};
protoOf(PrimitiveClasses).v6 = function () {
  return this.intArrayClass;
};
protoOf(PrimitiveClasses).w6 = function () {
  return this.floatArrayClass;
};
protoOf(PrimitiveClasses).x6 = function () {
  return this.doubleArrayClass;
};
protoOf(PrimitiveClasses).functionClass = function (arity) {
  var tmp0_elvis_lhs = get_functionClasses()[arity];
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.run' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp_0 = Function;
    var tmp_1 = 'Function' + arity;
    var result = new PrimitiveKClassImpl(tmp_0, tmp_1, PrimitiveClasses$functionClass$lambda(arity));
    // Inline function 'kotlin.js.asDynamic' call
    get_functionClasses()[arity] = result;
    tmp = result;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
var PrimitiveClasses_instance;
function PrimitiveClasses_getInstance() {
  if (PrimitiveClasses_instance == null)
    new PrimitiveClasses();
  return PrimitiveClasses_instance;
}
var properties_initialized_primitives_kt_jle18u;
function _init_properties_primitives_kt__3fums4() {
  if (!properties_initialized_primitives_kt_jle18u) {
    properties_initialized_primitives_kt_jle18u = true;
    // Inline function 'kotlin.arrayOfNulls' call
    functionClasses = Array(0);
  }
}
function getKClass(jClass) {
  if (jClass === String) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return PrimitiveClasses_getInstance().stringClass;
  }
  // Inline function 'kotlin.js.asDynamic' call
  var metadata = jClass.$metadata$;
  var tmp;
  if (metadata != null) {
    var tmp_0;
    if (metadata.$kClass$ == null) {
      var kClass = new SimpleKClassImpl(jClass);
      metadata.$kClass$ = kClass;
      tmp_0 = kClass;
    } else {
      tmp_0 = metadata.$kClass$;
    }
    tmp = tmp_0;
  } else {
    tmp = new SimpleKClassImpl(jClass);
  }
  return tmp;
}
function getKClassFromExpression(e) {
  var tmp;
  switch (typeof e) {
    case 'string':
      tmp = PrimitiveClasses_getInstance().stringClass;
      break;
    case 'number':
      var tmp_0;
      // Inline function 'kotlin.js.jsBitwiseOr' call

      // Inline function 'kotlin.js.asDynamic' call

      if ((e | 0) === e) {
        tmp_0 = PrimitiveClasses_getInstance().intClass;
      } else {
        tmp_0 = PrimitiveClasses_getInstance().doubleClass;
      }

      tmp = tmp_0;
      break;
    case 'boolean':
      tmp = PrimitiveClasses_getInstance().booleanClass;
      break;
    case 'function':
      var tmp_1 = PrimitiveClasses_getInstance();
      // Inline function 'kotlin.js.asDynamic' call

      tmp = tmp_1.functionClass(e.length);
      break;
    default:
      var tmp_2;
      if (isBooleanArray(e)) {
        tmp_2 = PrimitiveClasses_getInstance().booleanArrayClass;
      } else {
        if (isCharArray(e)) {
          tmp_2 = PrimitiveClasses_getInstance().charArrayClass;
        } else {
          if (isByteArray(e)) {
            tmp_2 = PrimitiveClasses_getInstance().byteArrayClass;
          } else {
            if (isShortArray(e)) {
              tmp_2 = PrimitiveClasses_getInstance().shortArrayClass;
            } else {
              if (isIntArray(e)) {
                tmp_2 = PrimitiveClasses_getInstance().intArrayClass;
              } else {
                if (isLongArray(e)) {
                  tmp_2 = get_longArrayClass();
                } else {
                  if (isFloatArray(e)) {
                    tmp_2 = PrimitiveClasses_getInstance().floatArrayClass;
                  } else {
                    if (isDoubleArray(e)) {
                      tmp_2 = PrimitiveClasses_getInstance().doubleArrayClass;
                    } else {
                      if (isInterface(e, KClass)) {
                        tmp_2 = getKClass(KClass);
                      } else {
                        if (isArray(e)) {
                          tmp_2 = PrimitiveClasses_getInstance().arrayClass;
                        } else {
                          var constructor = Object.getPrototypeOf(e).constructor;
                          var tmp_3;
                          if (constructor === Object) {
                            tmp_3 = PrimitiveClasses_getInstance().anyClass;
                          } else if (constructor === Error) {
                            tmp_3 = PrimitiveClasses_getInstance().throwableClass;
                          } else {
                            var jsClass = constructor;
                            tmp_3 = getKClass(jsClass);
                          }
                          tmp_2 = tmp_3;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }

      tmp = tmp_2;
      break;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return tmp;
}
function StringBuilder_init_$Init$(capacity, $this) {
  StringBuilder_init_$Init$_0($this);
  return $this;
}
function StringBuilder_init_$Create$(capacity) {
  return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_0($this) {
  StringBuilder.call($this, '');
  return $this;
}
function StringBuilder_init_$Create$_0() {
  return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
}
function StringBuilder(content) {
  this.i5_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.i5_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.i5_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).l5 = function (value) {
  this.i5_1 = this.i5_1 + toString(value);
  return this;
};
protoOf(StringBuilder).d = function (value) {
  this.i5_1 = this.i5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).j5 = function (value) {
  this.i5_1 = this.i5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).k5 = function (value) {
  var tmp = this;
  var tmp_0 = this.i5_1;
  tmp.i5_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.i5_1;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
}
function isWhitespace(_this__u8e3s4) {
  return isWhitespaceImpl(_this__u8e3s4);
}
function checkRadix(radix) {
  if (!(2 <= radix ? radix <= 36 : false)) {
    throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
  }
  return radix;
}
function toInt(_this__u8e3s4) {
  var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    numberFormatError(_this__u8e3s4);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function digitOf(char, radix) {
  // Inline function 'kotlin.let' call
  var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
  return it >= radix ? -1 : it;
}
var STRING_CASE_INSENSITIVE_ORDER;
function substring(_this__u8e3s4, startIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex);
}
function compareTo_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  _init_properties_stringJs_kt__bg7zye();
  if (ignoreCase) {
    var n1 = _this__u8e3s4.length;
    var n2 = other.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var min = Math.min(n1, n2);
    if (min === 0)
      return n1 - n2 | 0;
    var inductionVariable = 0;
    if (inductionVariable < min)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var thisChar = charCodeAt(_this__u8e3s4, index);
        var otherChar = charCodeAt(other, index);
        if (!(thisChar === otherChar)) {
          thisChar = uppercaseChar(thisChar);
          otherChar = uppercaseChar(otherChar);
          if (!(thisChar === otherChar)) {
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_0 = thisChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$2 = toString(this_0).toLowerCase();
            thisChar = charCodeAt(tmp$ret$2, 0);
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_1 = otherChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$6 = toString(this_1).toLowerCase();
            otherChar = charCodeAt(tmp$ret$6, 0);
            if (!(thisChar === otherChar)) {
              return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
            }
          }
        }
      }
       while (inductionVariable < min);
    return n1 - n2 | 0;
  } else {
    return compareTo(_this__u8e3s4, other);
  }
}
function sam$kotlin_Comparator$0(function_0) {
  this.y6_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).z6 = function (a, b) {
  return this.y6_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0).o1 = function () {
  return this.y6_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0).hashCode = function () {
  return hashCode_0(this.o1());
};
function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
  _init_properties_stringJs_kt__bg7zye();
  return compareTo_0(a, b, true);
}
var properties_initialized_stringJs_kt_nta8o4;
function _init_properties_stringJs_kt__bg7zye() {
  if (!properties_initialized_stringJs_kt_nta8o4) {
    properties_initialized_stringJs_kt_nta8o4 = true;
    var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
    STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
  }
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function startsWith(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeStartsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.startsWith(prefix, 0);
  } else
    return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).u = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = this.e();
    while (_iterator__ex2g4s.f()) {
      var element_0 = _iterator__ex2g4s.g();
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).v = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = elements.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (!this.u(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).m = function () {
  return this.h() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function IteratorImpl_0($outer) {
  this.b7_1 = $outer;
  this.a7_1 = 0;
}
protoOf(IteratorImpl_0).f = function () {
  return this.a7_1 < this.b7_1.h();
};
protoOf(IteratorImpl_0).g = function () {
  if (!this.f())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.a7_1;
  this.a7_1 = _unary__edvuaz + 1 | 0;
  return this.b7_1.n(_unary__edvuaz);
};
function Companion_3() {
  this.b2_1 = 2147483639;
}
protoOf(Companion_3).r2 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_3).s2 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_3).j4 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_3).d2 = function (c) {
  var hashCode = 1;
  var _iterator__ex2g4s = c.e();
  while (_iterator__ex2g4s.f()) {
    var e = _iterator__ex2g4s.g();
    var tmp = imul_0(31, hashCode);
    var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_3).c2 = function (c, other) {
  if (!(c.h() === other.h()))
    return false;
  var otherIterator = other.e();
  var _iterator__ex2g4s = c.e();
  while (_iterator__ex2g4s.f()) {
    var elem = _iterator__ex2g4s.g();
    var elemOther = otherIterator.g();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_3;
function Companion_getInstance_3() {
  return Companion_instance_3;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).e = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_3.c2(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_3.d2(this);
};
function AbstractMap$keys$1$iterator$1($entryIterator) {
  this.c7_1 = $entryIterator;
}
protoOf(AbstractMap$keys$1$iterator$1).f = function () {
  return this.c7_1.f();
};
protoOf(AbstractMap$keys$1$iterator$1).g = function () {
  return this.c7_1.g().w();
};
function AbstractMap$values$1$iterator$1($entryIterator) {
  this.d7_1 = $entryIterator;
}
protoOf(AbstractMap$values$1$iterator$1).f = function () {
  return this.d7_1.f();
};
protoOf(AbstractMap$values$1$iterator$1).g = function () {
  return this.d7_1.g().x();
};
function toString_2($this, entry) {
  return toString_3($this, entry.w()) + '=' + toString_3($this, entry.x());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.d1();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (equals(element.w(), key)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function Companion_4() {
}
var Companion_instance_4;
function Companion_getInstance_4() {
  return Companion_instance_4;
}
function AbstractMap$keys$1(this$0) {
  this.e7_1 = this$0;
  AbstractSet.call(this);
}
protoOf(AbstractMap$keys$1).a3 = function (element) {
  return this.e7_1.y(element);
};
protoOf(AbstractMap$keys$1).u = function (element) {
  if (!true)
    return false;
  return this.a3(element);
};
protoOf(AbstractMap$keys$1).e = function () {
  var entryIterator = this.e7_1.d1().e();
  return new AbstractMap$keys$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$keys$1).h = function () {
  return this.e7_1.h();
};
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap$values$1(this$0) {
  this.f7_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(AbstractMap$values$1).f3 = function (element) {
  return this.f7_1.z(element);
};
protoOf(AbstractMap$values$1).u = function (element) {
  if (!true)
    return false;
  return this.f3(element);
};
protoOf(AbstractMap$values$1).e = function () {
  var entryIterator = this.f7_1.d1().e();
  return new AbstractMap$values$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$values$1).h = function () {
  return this.f7_1.h();
};
function AbstractMap() {
  this.l2_1 = null;
  this.m2_1 = null;
}
protoOf(AbstractMap).y = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).z = function (value) {
  var tmp0 = this.d1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (equals(element.x(), value)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).n2 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.w();
  var value = entry.x();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).a1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).y(key);
  } else {
    tmp = false;
  }
  if (tmp) {
    return false;
  }
  return true;
};
protoOf(AbstractMap).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtMap) : false))
    return false;
  if (!(this.h() === other.h()))
    return false;
  var tmp0 = other.d1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (!this.n2(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).a1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode_0(this.d1());
};
protoOf(AbstractMap).m = function () {
  return this.h() === 0;
};
protoOf(AbstractMap).h = function () {
  return this.d1().h();
};
protoOf(AbstractMap).b1 = function () {
  if (this.l2_1 == null) {
    var tmp = this;
    tmp.l2_1 = new AbstractMap$keys$1(this);
  }
  return ensureNotNull(this.l2_1);
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.d1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
protoOf(AbstractMap).c1 = function () {
  if (this.m2_1 == null) {
    var tmp = this;
    tmp.m2_1 = new AbstractMap$values$1(this);
  }
  return ensureNotNull(this.m2_1);
};
function Companion_5() {
}
protoOf(Companion_5).p2 = function (c) {
  var hashCode = 0;
  var _iterator__ex2g4s = c.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = hashCode;
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_5).o2 = function (c, other) {
  if (!(c.h() === other.h()))
    return false;
  return c.v(other);
};
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractSet() {
  AbstractCollection.call(this);
}
protoOf(AbstractSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_5.o2(this, other);
};
protoOf(AbstractSet).hashCode = function () {
  return Companion_instance_5.p2(this);
};
function collectionToArrayCommonImpl(collection) {
  if (collection.m()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.h();
  var destination = Array(size);
  var iterator = collection.e();
  var index = 0;
  while (iterator.f()) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    destination[_unary__edvuaz] = iterator.g();
  }
  return destination;
}
function emptyList() {
  return EmptyList_getInstance();
}
function get_indices_0(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.h() - 1 | 0);
}
function arrayListOf(elements) {
  var tmp;
  if (elements.length === 0) {
    tmp = ArrayList_init_$Create$();
  } else {
    // Inline function 'kotlin.collections.asArrayList' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = new ArrayList(elements);
  }
  return tmp;
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function EmptyList() {
  EmptyList_instance = this;
  this.g7_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.m();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyList).hashCode = function () {
  return 1;
};
protoOf(EmptyList).toString = function () {
  return '[]';
};
protoOf(EmptyList).h = function () {
  return 0;
};
protoOf(EmptyList).m = function () {
  return true;
};
protoOf(EmptyList).h7 = function (element) {
  return false;
};
protoOf(EmptyList).u = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.h7(tmp);
};
protoOf(EmptyList).n = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).e = function () {
  return EmptyIterator_instance;
};
var EmptyList_instance;
function EmptyList_getInstance() {
  if (EmptyList_instance == null)
    new EmptyList();
  return EmptyList_instance;
}
function EmptyIterator() {
}
protoOf(EmptyIterator).f = function () {
  return false;
};
protoOf(EmptyIterator).g = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.h()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.n(0));
    default:
      return _this__u8e3s4;
  }
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.h() - 1 | 0;
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function IndexedValue(index, value) {
  this.i7_1 = index;
  this.j7_1 = value;
}
protoOf(IndexedValue).toString = function () {
  return 'IndexedValue(index=' + this.i7_1 + ', value=' + toString_0(this.j7_1) + ')';
};
protoOf(IndexedValue).hashCode = function () {
  var result = this.i7_1;
  result = imul_0(result, 31) + (this.j7_1 == null ? 0 : hashCode_0(this.j7_1)) | 0;
  return result;
};
protoOf(IndexedValue).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof IndexedValue))
    return false;
  if (!(this.i7_1 === other.i7_1))
    return false;
  if (!equals(this.j7_1, other.j7_1))
    return false;
  return true;
};
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.h();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function IndexingIterable(iteratorFactory) {
  this.k7_1 = iteratorFactory;
}
protoOf(IndexingIterable).e = function () {
  return new IndexingIterator(this.k7_1());
};
function IndexingIterator(iterator) {
  this.l7_1 = iterator;
  this.m7_1 = 0;
}
protoOf(IndexingIterator).f = function () {
  return this.l7_1.f();
};
protoOf(IndexingIterator).g = function () {
  var _unary__edvuaz = this.m7_1;
  this.m7_1 = _unary__edvuaz + 1 | 0;
  return new IndexedValue(checkIndexOverflow(_unary__edvuaz), this.l7_1.g());
};
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.n7(key);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.getOrElseNullable' call
    var value = _this__u8e3s4.a1(key);
    if (value == null && !_this__u8e3s4.y(key)) {
      throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
    } else {
      tmp$ret$0 = value;
      break $l$block_0;
    }
  }
  return tmp$ret$0;
}
function MapWithDefault() {
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
}
function toMap(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.h()) {
      case 0:
        tmp = emptyMap();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.n(0);
        } else {
          tmp_0 = _this__u8e3s4.e().g();
        }

        tmp = mapOf(tmp_0);
        break;
      default:
        tmp = toMap_0(_this__u8e3s4, LinkedHashMap_init_$Create$_0(mapCapacity(_this__u8e3s4.h())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyMap(toMap_0(_this__u8e3s4, LinkedHashMap_init_$Create$()));
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.o7_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.m();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyMap).hashCode = function () {
  return 0;
};
protoOf(EmptyMap).toString = function () {
  return '{}';
};
protoOf(EmptyMap).h = function () {
  return 0;
};
protoOf(EmptyMap).m = function () {
  return true;
};
protoOf(EmptyMap).p7 = function (key) {
  return false;
};
protoOf(EmptyMap).y = function (key) {
  if (!true)
    return false;
  return this.p7(key);
};
protoOf(EmptyMap).q7 = function (key) {
  return null;
};
protoOf(EmptyMap).a1 = function (key) {
  if (!true)
    return null;
  return this.q7(key);
};
protoOf(EmptyMap).d1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).b1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).c1 = function () {
  return EmptyList_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function toMap_0(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll_0(destination, _this__u8e3s4);
  return destination;
}
function optimizeReadOnlyMap(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.h()) {
    case 0:
      tmp = emptyMap();
      break;
    case 1:
      // Inline function 'kotlin.collections.toSingletonMapOrSelf' call

      tmp = _this__u8e3s4;
      break;
    default:
      tmp = _this__u8e3s4;
      break;
  }
  return tmp;
}
function putAll(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = _destruct__k2r9zo.t7();
    var value = _destruct__k2r9zo.u7();
    _this__u8e3s4.k2(key, value);
  }
}
function putAll_0(_this__u8e3s4, pairs) {
  var _iterator__ex2g4s = pairs.e();
  while (_iterator__ex2g4s.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.g();
    var key = _destruct__k2r9zo.t7();
    var value = _destruct__k2r9zo.u7();
    _this__u8e3s4.k2(key, value);
  }
}
function hashMapOf(pairs) {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$_0(mapCapacity(pairs.length));
  putAll(this_0, pairs);
  return this_0;
}
function addAll(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection))
    return _this__u8e3s4.o(elements);
  else {
    var result = false;
    var _iterator__ex2g4s = elements.e();
    while (_iterator__ex2g4s.f()) {
      var item = _iterator__ex2g4s.g();
      if (_this__u8e3s4.l(item))
        result = true;
    }
    return result;
  }
}
function IntIterator() {
}
protoOf(IntIterator).g = function () {
  return this.v7();
};
function calcNext($this) {
  while ($this.w7_1.f()) {
    var item = $this.w7_1.g();
    if ($this.z7_1.c8_1(item) === $this.z7_1.b8_1) {
      $this.y7_1 = item;
      $this.x7_1 = 1;
      return Unit_instance;
    }
  }
  $this.x7_1 = 0;
}
function FilteringSequence$iterator$1(this$0) {
  this.z7_1 = this$0;
  this.w7_1 = this$0.a8_1.e();
  this.x7_1 = -1;
  this.y7_1 = null;
}
protoOf(FilteringSequence$iterator$1).g = function () {
  if (this.x7_1 === -1) {
    calcNext(this);
  }
  if (this.x7_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var result = this.y7_1;
  this.y7_1 = null;
  this.x7_1 = -1;
  return result;
};
protoOf(FilteringSequence$iterator$1).f = function () {
  if (this.x7_1 === -1) {
    calcNext(this);
  }
  return this.x7_1 === 1;
};
function FilteringSequence(sequence, sendWhen, predicate) {
  sendWhen = sendWhen === VOID ? true : sendWhen;
  this.a8_1 = sequence;
  this.b8_1 = sendWhen;
  this.c8_1 = predicate;
}
protoOf(FilteringSequence).e = function () {
  return new FilteringSequence$iterator$1(this);
};
function TransformingSequence$iterator$1(this$0) {
  this.e8_1 = this$0;
  this.d8_1 = this$0.f8_1.e();
}
protoOf(TransformingSequence$iterator$1).g = function () {
  return this.e8_1.g8_1(this.d8_1.g());
};
protoOf(TransformingSequence$iterator$1).f = function () {
  return this.d8_1.f();
};
function TransformingSequence(sequence, transformer) {
  this.f8_1 = sequence;
  this.g8_1 = transformer;
}
protoOf(TransformingSequence).e = function () {
  return new TransformingSequence$iterator$1(this);
};
function EmptySet() {
  EmptySet_instance = this;
  this.h8_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.m();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptySet).hashCode = function () {
  return 0;
};
protoOf(EmptySet).toString = function () {
  return '[]';
};
protoOf(EmptySet).h = function () {
  return 0;
};
protoOf(EmptySet).m = function () {
  return true;
};
protoOf(EmptySet).i8 = function (elements) {
  return elements.m();
};
protoOf(EmptySet).v = function (elements) {
  return this.i8(elements);
};
protoOf(EmptySet).e = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function compareValues(a, b) {
  if (a === b)
    return 0;
  if (a == null)
    return -1;
  if (b == null)
    return 1;
  return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
}
function EnumEntriesList(entries) {
  AbstractList.call(this);
  this.j8_1 = entries;
}
protoOf(EnumEntriesList).h = function () {
  return this.j8_1.length;
};
protoOf(EnumEntriesList).n = function (index) {
  Companion_instance_3.r2(index, this.j8_1.length);
  return this.j8_1[index];
};
protoOf(EnumEntriesList).k8 = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.j8_1, element.f1_1);
  return target === element;
};
protoOf(EnumEntriesList).u = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.k8(element instanceof Enum ? element : THROW_CCE());
};
function enumEntries(entries) {
  return new EnumEntriesList(entries);
}
function getProgressionLastElement(start, end, step) {
  var tmp;
  if (step > 0) {
    tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
  } else if (step < 0) {
    tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
  } else {
    throw IllegalArgumentException_init_$Create$_0('Step is zero.');
  }
  return tmp;
}
function differenceModulo(a, b, c) {
  return mod(mod(a, c) - mod(b, c) | 0, c);
}
function mod(a, b) {
  var mod = a % b | 0;
  return mod >= 0 ? mod : mod + b | 0;
}
function Default() {
  Default_instance = this;
  Random.call(this);
  this.l8_1 = defaultPlatformRandom();
}
protoOf(Default).m8 = function (bitCount) {
  return this.l8_1.m8(bitCount);
};
protoOf(Default).v7 = function () {
  return this.l8_1.v7();
};
protoOf(Default).p = function (until) {
  return this.l8_1.p(until);
};
protoOf(Default).n8 = function (from, until) {
  return this.l8_1.n8(from, until);
};
var Default_instance;
function Default_getInstance() {
  if (Default_instance == null)
    new Default();
  return Default_instance;
}
function Random() {
  Default_getInstance();
}
protoOf(Random).v7 = function () {
  return this.m8(32);
};
protoOf(Random).p = function (until) {
  return this.n8(0, until);
};
protoOf(Random).n8 = function (from, until) {
  checkRangeBounds(from, until);
  var n = until - from | 0;
  if (n > 0 || n === -2147483648) {
    var tmp;
    if ((n & (-n | 0)) === n) {
      var bitCount = fastLog2(n);
      tmp = this.m8(bitCount);
    } else {
      var v;
      do {
        var bits = this.v7() >>> 1 | 0;
        v = bits % n | 0;
      }
       while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
      tmp = v;
    }
    var rnd = tmp;
    return from + rnd | 0;
  } else {
    while (true) {
      var rnd_0 = this.v7();
      if (from <= rnd_0 ? rnd_0 < until : false)
        return rnd_0;
    }
  }
};
function Random_0(seed) {
  return XorWowRandom_init_$Create$(convertToInt(seed), convertToInt(shiftRight(seed, 32)));
}
function checkRangeBounds(from, until) {
  // Inline function 'kotlin.require' call
  if (!(until > from)) {
    var message = boundsErrorMessage(from, until);
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function fastLog2(value) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return 31 - clz32(value) | 0;
}
function boundsErrorMessage(from, until) {
  return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
}
function Random_1(seed) {
  return XorWowRandom_init_$Create$(seed, seed >> 31);
}
function takeUpperBits(_this__u8e3s4, bitCount) {
  return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
}
function XorWowRandom_init_$Init$(seed1, seed2, $this) {
  XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
  return $this;
}
function XorWowRandom_init_$Create$(seed1, seed2) {
  return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
}
function checkInvariants($this) {
  // Inline function 'kotlin.require' call
  if (!!(($this.o8_1 | $this.p8_1 | $this.q8_1 | $this.r8_1 | $this.s8_1) === 0)) {
    var message = 'Initial state must have at least one non-zero element.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function Companion_6() {
  Companion_instance_6 = this;
  this.u8_1 = new Long(0, 0);
}
var Companion_instance_6;
function Companion_getInstance_6() {
  if (Companion_instance_6 == null)
    new Companion_6();
  return Companion_instance_6;
}
function XorWowRandom(x, y, z, w, v, addend) {
  Companion_getInstance_6();
  Random.call(this);
  this.o8_1 = x;
  this.p8_1 = y;
  this.q8_1 = z;
  this.r8_1 = w;
  this.s8_1 = v;
  this.t8_1 = addend;
  checkInvariants(this);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 64)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.v7();
    }
     while (inductionVariable < 64);
}
protoOf(XorWowRandom).v7 = function () {
  var t = this.o8_1;
  t = t ^ (t >>> 2 | 0);
  this.o8_1 = this.p8_1;
  this.p8_1 = this.q8_1;
  this.q8_1 = this.r8_1;
  var v0 = this.s8_1;
  this.r8_1 = v0;
  t = t ^ t << 1 ^ v0 ^ v0 << 4;
  this.s8_1 = t;
  this.t8_1 = this.t8_1 + 362437 | 0;
  return t + this.t8_1 | 0;
};
protoOf(XorWowRandom).m8 = function (bitCount) {
  return takeUpperBits(this.v7(), bitCount);
};
function Companion_7() {
  Companion_instance_7 = this;
  this.r_1 = new IntRange(1, 0);
}
var Companion_instance_7;
function Companion_getInstance_7() {
  if (Companion_instance_7 == null)
    new Companion_7();
  return Companion_instance_7;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_7();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).m = function () {
  return this.y8_1 > this.z8_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.m() && other.m() || (this.y8_1 === other.y8_1 && this.z8_1 === other.z8_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.m() ? -1 : imul_0(31, this.y8_1) + this.z8_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.y8_1 + '..' + this.z8_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.b9_1 = step;
  this.c9_1 = last;
  this.d9_1 = this.b9_1 > 0 ? first <= last : first >= last;
  this.e9_1 = this.d9_1 ? first : this.c9_1;
}
protoOf(IntProgressionIterator).f = function () {
  return this.d9_1;
};
protoOf(IntProgressionIterator).v7 = function () {
  var value = this.e9_1;
  if (value === this.c9_1) {
    if (!this.d9_1)
      throw NoSuchElementException_init_$Create$();
    this.d9_1 = false;
  } else {
    this.e9_1 = this.e9_1 + this.b9_1 | 0;
  }
  return value;
};
function Companion_8() {
}
var Companion_instance_8;
function Companion_getInstance_8() {
  return Companion_instance_8;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.y8_1 = start;
  this.z8_1 = getProgressionLastElement(start, endInclusive, step);
  this.a9_1 = step;
}
protoOf(IntProgression).e = function () {
  return new IntProgressionIterator(this.y8_1, this.z8_1, this.a9_1);
};
protoOf(IntProgression).m = function () {
  return this.a9_1 > 0 ? this.y8_1 > this.z8_1 : this.y8_1 < this.z8_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.m() && other.m() || (this.y8_1 === other.y8_1 && this.z8_1 === other.z8_1 && this.a9_1 === other.a9_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.m() ? -1 : imul_0(31, imul_0(31, this.y8_1) + this.z8_1 | 0) + this.a9_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.a9_1 > 0 ? '' + this.y8_1 + '..' + this.z8_1 + ' step ' + this.a9_1 : '' + this.y8_1 + ' downTo ' + this.z8_1 + ' step ' + (-this.a9_1 | 0);
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.d(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.d(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.l5(element.f9_1);
      else {
        _this__u8e3s4.d(toString_1(element));
      }
    }
  }
}
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 === other)
    return true;
  if (!ignoreCase)
    return false;
  var thisUpper = uppercaseChar(_this__u8e3s4);
  var otherUpper = uppercaseChar(other);
  var tmp;
  if (thisUpper === otherUpper) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$1 = toString(thisUpper).toLowerCase();
    var tmp_0 = charCodeAt(tmp$ret$1, 0);
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$5 = toString(otherUpper).toLowerCase();
    tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
  }
  return tmp;
}
function toIntOrNull(_this__u8e3s4) {
  return toIntOrNull_0(_this__u8e3s4, 10);
}
function toIntOrNull_0(_this__u8e3s4, radix) {
  checkRadix(radix);
  var length = _this__u8e3s4.length;
  if (length === 0)
    return null;
  var start;
  var isNegative;
  var limit;
  var firstChar = charCodeAt(_this__u8e3s4, 0);
  if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
    if (length === 1)
      return null;
    start = 1;
    if (firstChar === _Char___init__impl__6a9atx(45)) {
      isNegative = true;
      limit = -2147483648;
    } else if (firstChar === _Char___init__impl__6a9atx(43)) {
      isNegative = false;
      limit = -2147483647;
    } else
      return null;
  } else {
    start = 0;
    isNegative = false;
    limit = -2147483647;
  }
  var limitForMaxRadix = -59652323;
  var limitBeforeMul = limitForMaxRadix;
  var result = 0;
  var inductionVariable = start;
  if (inductionVariable < length)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
      if (digit < 0)
        return null;
      if (result < limitBeforeMul) {
        if (limitBeforeMul === limitForMaxRadix) {
          limitBeforeMul = limit / radix | 0;
          if (result < limitBeforeMul) {
            return null;
          }
        } else {
          return null;
        }
      }
      result = imul_0(result, radix);
      if (result < (limit + digit | 0))
        return null;
      result = result - digit | 0;
    }
     while (inductionVariable < length);
  return isNegative ? result : -result | 0;
}
function numberFormatError(input) {
  throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
}
function removePrefix(_this__u8e3s4, prefix) {
  if (startsWith_0(_this__u8e3s4, prefix)) {
    return substring(_this__u8e3s4, charSequenceLength(prefix));
  }
  return _this__u8e3s4;
}
function isBlank(_this__u8e3s4) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.text.all' call
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
      var element = charSequenceGet(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (!isWhitespace(element)) {
        tmp$ret$0 = false;
        break $l$block;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
function startsWith_0(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (!ignoreCase) {
    tmp_0 = typeof _this__u8e3s4 === 'string';
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = typeof prefix === 'string';
  } else {
    tmp = false;
  }
  if (tmp)
    return startsWith(_this__u8e3s4, prefix);
  else {
    return regionMatchesImpl(_this__u8e3s4, 0, prefix, 0, charSequenceLength(prefix), ignoreCase);
  }
}
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
var LazyThreadSafetyMode_SYNCHRONIZED_instance;
var LazyThreadSafetyMode_PUBLICATION_instance;
var LazyThreadSafetyMode_NONE_instance;
var LazyThreadSafetyMode_entriesInitialized;
function LazyThreadSafetyMode_initEntries() {
  if (LazyThreadSafetyMode_entriesInitialized)
    return Unit_instance;
  LazyThreadSafetyMode_entriesInitialized = true;
  LazyThreadSafetyMode_SYNCHRONIZED_instance = new LazyThreadSafetyMode('SYNCHRONIZED', 0);
  LazyThreadSafetyMode_PUBLICATION_instance = new LazyThreadSafetyMode('PUBLICATION', 1);
  LazyThreadSafetyMode_NONE_instance = new LazyThreadSafetyMode('NONE', 2);
}
function LazyThreadSafetyMode(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function UnsafeLazyImpl(initializer) {
  this.g9_1 = initializer;
  this.h9_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).x = function () {
  if (this.h9_1 === UNINITIALIZED_VALUE_instance) {
    this.h9_1 = ensureNotNull(this.g9_1)();
    this.g9_1 = null;
  }
  return this.h9_1;
};
protoOf(UnsafeLazyImpl).i9 = function () {
  return !(this.h9_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.i9() ? toString_0(this.x()) : 'Lazy value not initialized yet.';
};
function UNINITIALIZED_VALUE() {
}
var UNINITIALIZED_VALUE_instance;
function UNINITIALIZED_VALUE_getInstance() {
  return UNINITIALIZED_VALUE_instance;
}
function LazyThreadSafetyMode_PUBLICATION_getInstance() {
  LazyThreadSafetyMode_initEntries();
  return LazyThreadSafetyMode_PUBLICATION_instance;
}
function Pair(first, second) {
  this.r7_1 = first;
  this.s7_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.r7_1) + ', ' + toString_0(this.s7_1) + ')';
};
protoOf(Pair).t7 = function () {
  return this.r7_1;
};
protoOf(Pair).u7 = function () {
  return this.s7_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.r7_1 == null ? 0 : hashCode_0(this.r7_1);
  result = imul_0(result, 31) + (this.s7_1 == null ? 0 : hashCode_0(this.s7_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.r7_1, other.r7_1))
    return false;
  if (!equals(this.s7_1, other.s7_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function Triple(first, second, third) {
  this.j9_1 = first;
  this.k9_1 = second;
  this.l9_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.j9_1) + ', ' + toString_0(this.k9_1) + ', ' + toString_0(this.l9_1) + ')';
};
protoOf(Triple).hashCode = function () {
  var result = this.j9_1 == null ? 0 : hashCode_0(this.j9_1);
  result = imul_0(result, 31) + (this.k9_1 == null ? 0 : hashCode_0(this.k9_1)) | 0;
  result = imul_0(result, 31) + (this.l9_1 == null ? 0 : hashCode_0(this.l9_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  if (!equals(this.j9_1, other.j9_1))
    return false;
  if (!equals(this.k9_1, other.k9_1))
    return false;
  if (!equals(this.l9_1, other.l9_1))
    return false;
  return true;
};
function SerialDescriptor() {
}
function get_elementDescriptors(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new elementDescriptors$$inlined$Iterable$1(_this__u8e3s4);
}
function get_elementNames(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new elementNames$$inlined$Iterable$1(_this__u8e3s4);
}
function elementDescriptors$1($this_elementDescriptors) {
  this.s9_1 = $this_elementDescriptors;
  this.r9_1 = $this_elementDescriptors.o9();
}
protoOf(elementDescriptors$1).f = function () {
  return this.r9_1 > 0;
};
protoOf(elementDescriptors$1).g = function () {
  var tmp = this.s9_1.o9();
  var _unary__edvuaz = this.r9_1;
  this.r9_1 = _unary__edvuaz - 1 | 0;
  return this.s9_1.q9(tmp - _unary__edvuaz | 0);
};
function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
  this.t9_1 = $this_elementDescriptors;
}
protoOf(elementDescriptors$$inlined$Iterable$1).e = function () {
  return new elementDescriptors$1(this.t9_1);
};
function elementNames$1($this_elementNames) {
  this.v9_1 = $this_elementNames;
  this.u9_1 = $this_elementNames.o9();
}
protoOf(elementNames$1).f = function () {
  return this.u9_1 > 0;
};
protoOf(elementNames$1).g = function () {
  var tmp = this.v9_1.o9();
  var _unary__edvuaz = this.u9_1;
  this.u9_1 = _unary__edvuaz - 1 | 0;
  return this.v9_1.p9(tmp - _unary__edvuaz | 0);
};
function elementNames$$inlined$Iterable$1($this_elementNames) {
  this.w9_1 = $this_elementNames;
}
protoOf(elementNames$$inlined$Iterable$1).e = function () {
  return new elementNames$1(this.w9_1);
};
function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
  var tmp;
  if (builder === VOID) {
    tmp = buildSerialDescriptor$lambda;
  } else {
    tmp = builder;
  }
  builder = tmp;
  // Inline function 'kotlin.text.isNotBlank' call
  // Inline function 'kotlin.require' call
  if (!!isBlank(serialName)) {
    var message = 'Blank serial names are prohibited';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!!equals(kind, CLASS_getInstance())) {
    var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
  builder(sdBuilder);
  return new SerialDescriptorImpl(serialName, kind, sdBuilder.aa_1.h(), toList(typeParameters), sdBuilder);
}
function ClassSerialDescriptorBuilder(serialName) {
  this.x9_1 = serialName;
  this.y9_1 = false;
  this.z9_1 = emptyList();
  this.aa_1 = ArrayList_init_$Create$();
  this.ba_1 = HashSet_init_$Create$();
  this.ca_1 = ArrayList_init_$Create$();
  this.da_1 = ArrayList_init_$Create$();
  this.ea_1 = ArrayList_init_$Create$();
}
function _get__hashCode__tgwhef($this) {
  var tmp0 = $this.qa_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$_get__hashCode_$ref_2v7wzp(), null);
  return tmp0.x();
}
function SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
  return function () {
    return hashCodeImpl(this$0, this$0.pa_1);
  };
}
function SerialDescriptorImpl$_get__hashCode_$ref_2v7wzp() {
  return function (p0) {
    return _get__hashCode__tgwhef(p0);
  };
}
function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
  this.fa_1 = serialName;
  this.ga_1 = kind;
  this.ha_1 = elementsCount;
  this.ia_1 = builder.z9_1;
  this.ja_1 = toHashSet(builder.aa_1);
  var tmp = this;
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_0 = builder.aa_1;
  tmp.ka_1 = copyToArray(this_0);
  this.la_1 = compactArray(builder.ca_1);
  var tmp_0 = this;
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_1 = builder.da_1;
  tmp_0.ma_1 = copyToArray(this_1);
  this.na_1 = toBooleanArray(builder.ea_1);
  var tmp_1 = this;
  // Inline function 'kotlin.collections.map' call
  var this_2 = withIndex(this.ka_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s = this_2.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var tmp$ret$4 = to(item.j7_1, item.i7_1);
    destination.l(tmp$ret$4);
  }
  tmp_1.oa_1 = toMap(destination);
  this.pa_1 = compactArray(typeParameters);
  var tmp_2 = this;
  tmp_2.qa_1 = lazy_0(SerialDescriptorImpl$_hashCode$delegate$lambda(this));
}
protoOf(SerialDescriptorImpl).m9 = function () {
  return this.fa_1;
};
protoOf(SerialDescriptorImpl).n9 = function () {
  return this.ga_1;
};
protoOf(SerialDescriptorImpl).o9 = function () {
  return this.ha_1;
};
protoOf(SerialDescriptorImpl).ra = function () {
  return this.ja_1;
};
protoOf(SerialDescriptorImpl).p9 = function (index) {
  return getChecked(this.ka_1, index);
};
protoOf(SerialDescriptorImpl).q9 = function (index) {
  return getChecked(this.la_1, index);
};
protoOf(SerialDescriptorImpl).equals = function (other) {
  var tmp$ret$0;
  $l$block_5: {
    // Inline function 'kotlinx.serialization.internal.equalsImpl' call
    if (this === other) {
      tmp$ret$0 = true;
      break $l$block_5;
    }
    if (!(other instanceof SerialDescriptorImpl)) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!(this.m9() === other.m9())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!contentEquals(this.pa_1, other.pa_1)) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!(this.o9() === other.o9())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    var inductionVariable = 0;
    var last = this.o9();
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(this.q9(index).m9() === other.q9(index).m9())) {
          tmp$ret$0 = false;
          break $l$block_5;
        }
        if (!equals(this.q9(index).n9(), other.q9(index).n9())) {
          tmp$ret$0 = false;
          break $l$block_5;
        }
      }
       while (inductionVariable < last);
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(SerialDescriptorImpl).hashCode = function () {
  return _get__hashCode__tgwhef(this);
};
protoOf(SerialDescriptorImpl).toString = function () {
  return toStringImpl_0(this);
};
function buildSerialDescriptor$lambda(_this__u8e3s4) {
  return Unit_instance;
}
function ENUM() {
  ENUM_instance = this;
  SerialKind.call(this);
}
var ENUM_instance;
function ENUM_getInstance() {
  if (ENUM_instance == null)
    new ENUM();
  return ENUM_instance;
}
function SerialKind() {
}
protoOf(SerialKind).toString = function () {
  return ensureNotNull(getKClassFromExpression(this).w5());
};
protoOf(SerialKind).hashCode = function () {
  return getStringHashCode(this.toString());
};
function BOOLEAN() {
  BOOLEAN_instance = this;
  PrimitiveKind.call(this);
}
var BOOLEAN_instance;
function BOOLEAN_getInstance() {
  if (BOOLEAN_instance == null)
    new BOOLEAN();
  return BOOLEAN_instance;
}
function INT() {
  INT_instance = this;
  PrimitiveKind.call(this);
}
var INT_instance;
function INT_getInstance() {
  if (INT_instance == null)
    new INT();
  return INT_instance;
}
function DOUBLE() {
  DOUBLE_instance = this;
  PrimitiveKind.call(this);
}
var DOUBLE_instance;
function DOUBLE_getInstance() {
  if (DOUBLE_instance == null)
    new DOUBLE();
  return DOUBLE_instance;
}
function STRING() {
  STRING_instance = this;
  PrimitiveKind.call(this);
}
var STRING_instance;
function STRING_getInstance() {
  if (STRING_instance == null)
    new STRING();
  return STRING_instance;
}
function PrimitiveKind() {
  SerialKind.call(this);
}
function CLASS() {
  CLASS_instance = this;
  StructureKind.call(this);
}
var CLASS_instance;
function CLASS_getInstance() {
  if (CLASS_instance == null)
    new CLASS();
  return CLASS_instance;
}
function LIST() {
  LIST_instance = this;
  StructureKind.call(this);
}
var LIST_instance;
function LIST_getInstance() {
  if (LIST_instance == null)
    new LIST();
  return LIST_instance;
}
function OBJECT() {
  OBJECT_instance = this;
  StructureKind.call(this);
}
var OBJECT_instance;
function OBJECT_getInstance() {
  if (OBJECT_instance == null)
    new OBJECT();
  return OBJECT_instance;
}
function StructureKind() {
  SerialKind.call(this);
}
function CachedNames() {
}
function ArrayListClassDesc(elementDesc) {
  ListLikeDescriptor.call(this, elementDesc);
}
protoOf(ArrayListClassDesc).m9 = function () {
  return 'kotlin.collections.ArrayList';
};
function ListLikeDescriptor(elementDescriptor) {
  this.ua_1 = elementDescriptor;
  this.va_1 = 1;
}
protoOf(ListLikeDescriptor).n9 = function () {
  return LIST_getInstance();
};
protoOf(ListLikeDescriptor).o9 = function () {
  return this.va_1;
};
protoOf(ListLikeDescriptor).p9 = function (index) {
  return index.toString();
};
protoOf(ListLikeDescriptor).q9 = function (index) {
  // Inline function 'kotlin.require' call
  if (!(index >= 0)) {
    var message = 'Illegal index ' + index + ', ' + this.m9() + ' expects only non-negative indices';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return this.ua_1;
};
protoOf(ListLikeDescriptor).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof ListLikeDescriptor))
    return false;
  if (equals(this.ua_1, other.ua_1) && this.m9() === other.m9())
    return true;
  return false;
};
protoOf(ListLikeDescriptor).hashCode = function () {
  return imul_0(hashCode_0(this.ua_1), 31) + getStringHashCode(this.m9()) | 0;
};
protoOf(ListLikeDescriptor).toString = function () {
  return this.m9() + '(' + toString_1(this.ua_1) + ')';
};
function ArrayListSerializer(element) {
  CollectionSerializer.call(this, element);
  this.xa_1 = new ArrayListClassDesc(element.ya());
}
protoOf(ArrayListSerializer).ya = function () {
  return this.xa_1;
};
function CollectionSerializer(element) {
  CollectionLikeSerializer.call(this, element);
}
function CollectionLikeSerializer(elementSerializer) {
  AbstractCollectionSerializer.call(this);
  this.za_1 = elementSerializer;
}
function AbstractCollectionSerializer() {
}
function createSimpleEnumSerializer(serialName, values) {
  return new EnumSerializer(serialName, values);
}
function createUnmarkedDescriptor($this, serialName) {
  var d = new EnumDescriptor(serialName, $this.ab_1.length);
  // Inline function 'kotlin.collections.forEach' call
  var indexedObject = $this.ab_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    d.pb(element.e1_1);
  }
  return d;
}
function EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
  return function () {
    var tmp0_elvis_lhs = this$0.bb_1;
    return tmp0_elvis_lhs == null ? createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
  };
}
function EnumSerializer$_get_descriptor_$ref_j67dlw() {
  return function (p0) {
    return p0.ya();
  };
}
function EnumSerializer(serialName, values) {
  this.ab_1 = values;
  this.bb_1 = null;
  var tmp = this;
  tmp.cb_1 = lazy_0(EnumSerializer$descriptor$delegate$lambda(this, serialName));
}
protoOf(EnumSerializer).ya = function () {
  var tmp0 = this.cb_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$_get_descriptor_$ref_j67dlw(), null);
  return tmp0.x();
};
protoOf(EnumSerializer).toString = function () {
  return 'kotlinx.serialization.internal.EnumSerializer<' + this.ya().m9() + '>';
};
function _get_elementDescriptors__y23q9p($this) {
  var tmp0 = $this.dc_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$_get_elementDescriptors_$ref_5lvk4a(), null);
  return tmp0.x();
}
function EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
  return function () {
    var tmp = 0;
    var tmp_0 = $elementsCount;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.p9(tmp_2), OBJECT_getInstance(), []);
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  };
}
function EnumDescriptor$_get_elementDescriptors_$ref_5lvk4a() {
  return function (p0) {
    return _get_elementDescriptors__y23q9p(p0);
  };
}
function EnumDescriptor(name, elementsCount) {
  PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
  this.cc_1 = ENUM_getInstance();
  var tmp = this;
  tmp.dc_1 = lazy_0(EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
}
protoOf(EnumDescriptor).n9 = function () {
  return this.cc_1;
};
protoOf(EnumDescriptor).q9 = function (index) {
  return getChecked(_get_elementDescriptors__y23q9p(this), index);
};
protoOf(EnumDescriptor).equals = function (other) {
  if (this === other)
    return true;
  if (other == null)
    return false;
  if (!isInterface(other, SerialDescriptor))
    return false;
  if (!(other.n9() === ENUM_getInstance()))
    return false;
  if (!(this.m9() === other.m9()))
    return false;
  if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
    return false;
  return true;
};
protoOf(EnumDescriptor).toString = function () {
  return joinToString_0(get_elementNames(this), ', ', this.m9() + '(', ')');
};
protoOf(EnumDescriptor).hashCode = function () {
  var result = getStringHashCode(this.m9());
  // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
  // Inline function 'kotlin.collections.fold' call
  var accumulator = 1;
  var _iterator__ex2g4s = get_elementNames(this).e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var hash = accumulator;
    var tmp = imul_0(31, hash);
    // Inline function 'kotlin.hashCode' call
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  var elementsHashCode = accumulator;
  result = imul_0(31, result) + elementsHashCode | 0;
  return result;
};
function get_EMPTY_DESCRIPTOR_ARRAY() {
  _init_properties_Platform_common_kt__3qzecs();
  return EMPTY_DESCRIPTOR_ARRAY;
}
var EMPTY_DESCRIPTOR_ARRAY;
function cachedSerialNames(_this__u8e3s4) {
  _init_properties_Platform_common_kt__3qzecs();
  if (isInterface(_this__u8e3s4, CachedNames))
    return _this__u8e3s4.ra();
  var result = HashSet_init_$Create$_0(_this__u8e3s4.o9());
  var inductionVariable = 0;
  var last = _this__u8e3s4.o9();
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = _this__u8e3s4.p9(i);
      result.l(element);
    }
     while (inductionVariable < last);
  return result;
}
function compactArray(_this__u8e3s4) {
  _init_properties_Platform_common_kt__3qzecs();
  // Inline function 'kotlin.takeUnless' call
  var tmp;
  // Inline function 'kotlin.collections.isNullOrEmpty' call
  if (!(_this__u8e3s4 == null || _this__u8e3s4.m())) {
    tmp = _this__u8e3s4;
  } else {
    tmp = null;
  }
  var tmp0_safe_receiver = tmp;
  var tmp_0;
  if (tmp0_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.collections.toTypedArray' call
    tmp_0 = copyToArray(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp_0;
  return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
}
var properties_initialized_Platform_common_kt_i7q4ty;
function _init_properties_Platform_common_kt__3qzecs() {
  if (!properties_initialized_Platform_common_kt_i7q4ty) {
    properties_initialized_Platform_common_kt_i7q4ty = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    EMPTY_DESCRIPTOR_ARRAY = [];
  }
}
function hashCodeImpl(_this__u8e3s4, typeParams) {
  var result = getStringHashCode(_this__u8e3s4.m9());
  result = imul_0(31, result) + contentHashCode(typeParams) | 0;
  var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
  // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
  // Inline function 'kotlin.collections.fold' call
  var accumulator = 1;
  var _iterator__ex2g4s = elementDescriptors.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var hash = accumulator;
    var tmp = imul_0(31, hash);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = element.m9();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  var namesHash = accumulator;
  // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
  // Inline function 'kotlin.collections.fold' call
  var accumulator_0 = 1;
  var _iterator__ex2g4s_0 = elementDescriptors.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    var hash_0 = accumulator_0;
    var tmp_0 = imul_0(31, hash_0);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = element_0.n9();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
  }
  var kindHash = accumulator_0;
  result = imul_0(31, result) + namesHash | 0;
  result = imul_0(31, result) + kindHash | 0;
  return result;
}
function toStringImpl_0(_this__u8e3s4) {
  var tmp = until(0, _this__u8e3s4.o9());
  var tmp_0 = _this__u8e3s4.m9() + '(';
  return joinToString_0(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
}
function _get_childSerializers__7vnyfa($this) {
  var tmp0 = $this.mb_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_e7suca(), null);
  return tmp0.x();
}
function _get__hashCode__tgwhef_0($this) {
  var tmp0 = $this.ob_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$_get__hashCode_$ref_cmj4vz(), null);
  return tmp0.x();
}
function buildIndices($this) {
  var indices = HashMap_init_$Create$();
  var inductionVariable = 0;
  var last = $this.hb_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.set' call
      var key = $this.hb_1[i];
      indices.k2(key, i);
    }
     while (inductionVariable <= last);
  return indices;
}
function PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.eb_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.gc();
    return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
  };
}
function PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_e7suca() {
  return function (p0) {
    return _get_childSerializers__7vnyfa(p0);
  };
}
function PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.eb_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.hc();
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(tmp1_safe_receiver.length);
      var inductionVariable = 0;
      var last = tmp1_safe_receiver.length;
      while (inductionVariable < last) {
        var item = tmp1_safe_receiver[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$2 = item.ya();
        destination.l(tmp$ret$2);
      }
      tmp = destination;
    }
    return compactArray(tmp);
  };
}
function PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_jk3pka() {
  return function (p0) {
    return p0.ec();
  };
}
function PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
  return function () {
    return hashCodeImpl(this$0, this$0.ec());
  };
}
function PluginGeneratedSerialDescriptor$_get__hashCode_$ref_cmj4vz() {
  return function (p0) {
    return _get__hashCode__tgwhef_0(p0);
  };
}
function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
  generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
  this.db_1 = serialName;
  this.eb_1 = generatedSerializer;
  this.fb_1 = elementsCount;
  this.gb_1 = -1;
  var tmp = this;
  var tmp_0 = 0;
  var tmp_1 = this.fb_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_2 = Array(tmp_1);
  while (tmp_0 < tmp_1) {
    tmp_2[tmp_0] = '[UNINITIALIZED]';
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.hb_1 = tmp_2;
  var tmp_3 = this;
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.fb_1;
  tmp_3.ib_1 = Array(size);
  this.jb_1 = null;
  this.kb_1 = booleanArray(this.fb_1);
  this.lb_1 = emptyMap();
  var tmp_4 = this;
  var tmp_5 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp_4.mb_1 = lazy(tmp_5, PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
  var tmp_6 = this;
  var tmp_7 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp_6.nb_1 = lazy(tmp_7, PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
  var tmp_8 = this;
  var tmp_9 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp_8.ob_1 = lazy(tmp_9, PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
}
protoOf(PluginGeneratedSerialDescriptor).m9 = function () {
  return this.db_1;
};
protoOf(PluginGeneratedSerialDescriptor).o9 = function () {
  return this.fb_1;
};
protoOf(PluginGeneratedSerialDescriptor).n9 = function () {
  return CLASS_getInstance();
};
protoOf(PluginGeneratedSerialDescriptor).ra = function () {
  return this.lb_1.b1();
};
protoOf(PluginGeneratedSerialDescriptor).ec = function () {
  var tmp0 = this.nb_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_jk3pka(), null);
  return tmp0.x();
};
protoOf(PluginGeneratedSerialDescriptor).fc = function (name, isOptional) {
  this.gb_1 = this.gb_1 + 1 | 0;
  this.hb_1[this.gb_1] = name;
  this.kb_1[this.gb_1] = isOptional;
  this.ib_1[this.gb_1] = null;
  if (this.gb_1 === (this.fb_1 - 1 | 0)) {
    this.lb_1 = buildIndices(this);
  }
};
protoOf(PluginGeneratedSerialDescriptor).pb = function (name, isOptional, $super) {
  isOptional = isOptional === VOID ? false : isOptional;
  var tmp;
  if ($super === VOID) {
    this.fc(name, isOptional);
    tmp = Unit_instance;
  } else {
    tmp = $super.fc.call(this, name, isOptional);
  }
  return tmp;
};
protoOf(PluginGeneratedSerialDescriptor).q9 = function (index) {
  return getChecked(_get_childSerializers__7vnyfa(this), index).ya();
};
protoOf(PluginGeneratedSerialDescriptor).p9 = function (index) {
  return getChecked(this.hb_1, index);
};
protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
  var tmp$ret$0;
  $l$block_5: {
    // Inline function 'kotlinx.serialization.internal.equalsImpl' call
    if (this === other) {
      tmp$ret$0 = true;
      break $l$block_5;
    }
    if (!(other instanceof PluginGeneratedSerialDescriptor)) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!(this.m9() === other.m9())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!contentEquals(this.ec(), other.ec())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!(this.o9() === other.o9())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    var inductionVariable = 0;
    var last = this.o9();
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(this.q9(index).m9() === other.q9(index).m9())) {
          tmp$ret$0 = false;
          break $l$block_5;
        }
        if (!equals(this.q9(index).n9(), other.q9(index).n9())) {
          tmp$ret$0 = false;
          break $l$block_5;
        }
      }
       while (inductionVariable < last);
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
  return _get__hashCode__tgwhef_0(this);
};
protoOf(PluginGeneratedSerialDescriptor).toString = function () {
  return toStringImpl_0(this);
};
function toStringImpl$lambda($this_toStringImpl) {
  return function (i) {
    return $this_toStringImpl.p9(i) + ': ' + $this_toStringImpl.q9(i).m9();
  };
}
function get_EMPTY_SERIALIZER_ARRAY() {
  _init_properties_PluginHelperInterfaces_kt__xgvzfp();
  return EMPTY_SERIALIZER_ARRAY;
}
var EMPTY_SERIALIZER_ARRAY;
function GeneratedSerializer() {
}
var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
  if (!properties_initialized_PluginHelperInterfaces_kt_ap8in1) {
    properties_initialized_PluginHelperInterfaces_kt_ap8in1 = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    EMPTY_SERIALIZER_ARRAY = [];
  }
}
function StringSerializer() {
  StringSerializer_instance = this;
  this.ic_1 = new PrimitiveSerialDescriptor('kotlin.String', STRING_getInstance());
}
protoOf(StringSerializer).ya = function () {
  return this.ic_1;
};
var StringSerializer_instance;
function StringSerializer_getInstance() {
  if (StringSerializer_instance == null)
    new StringSerializer();
  return StringSerializer_instance;
}
function DoubleSerializer() {
  DoubleSerializer_instance = this;
  this.jc_1 = new PrimitiveSerialDescriptor('kotlin.Double', DOUBLE_getInstance());
}
protoOf(DoubleSerializer).ya = function () {
  return this.jc_1;
};
var DoubleSerializer_instance;
function DoubleSerializer_getInstance() {
  if (DoubleSerializer_instance == null)
    new DoubleSerializer();
  return DoubleSerializer_instance;
}
function IntSerializer() {
  IntSerializer_instance = this;
  this.kc_1 = new PrimitiveSerialDescriptor('kotlin.Int', INT_getInstance());
}
protoOf(IntSerializer).ya = function () {
  return this.kc_1;
};
var IntSerializer_instance;
function IntSerializer_getInstance() {
  if (IntSerializer_instance == null)
    new IntSerializer();
  return IntSerializer_instance;
}
function BooleanSerializer() {
  BooleanSerializer_instance = this;
  this.lc_1 = new PrimitiveSerialDescriptor('kotlin.Boolean', BOOLEAN_getInstance());
}
protoOf(BooleanSerializer).ya = function () {
  return this.lc_1;
};
var BooleanSerializer_instance;
function BooleanSerializer_getInstance() {
  if (BooleanSerializer_instance == null)
    new BooleanSerializer();
  return BooleanSerializer_instance;
}
function error($this) {
  throw IllegalStateException_init_$Create$_0('Primitive descriptor ' + $this.mc_1 + ' does not have elements');
}
function PrimitiveSerialDescriptor(serialName, kind) {
  this.mc_1 = serialName;
  this.nc_1 = kind;
}
protoOf(PrimitiveSerialDescriptor).m9 = function () {
  return this.mc_1;
};
protoOf(PrimitiveSerialDescriptor).n9 = function () {
  return this.nc_1;
};
protoOf(PrimitiveSerialDescriptor).o9 = function () {
  return 0;
};
protoOf(PrimitiveSerialDescriptor).p9 = function (index) {
  error(this);
};
protoOf(PrimitiveSerialDescriptor).q9 = function (index) {
  error(this);
};
protoOf(PrimitiveSerialDescriptor).toString = function () {
  return 'PrimitiveDescriptor(' + this.mc_1 + ')';
};
protoOf(PrimitiveSerialDescriptor).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PrimitiveSerialDescriptor))
    return false;
  if (this.mc_1 === other.mc_1 && equals(this.nc_1, other.nc_1))
    return true;
  return false;
};
protoOf(PrimitiveSerialDescriptor).hashCode = function () {
  return getStringHashCode(this.mc_1) + imul_0(31, this.nc_1.hashCode()) | 0;
};
function SerializableWith() {
}
function getChecked(_this__u8e3s4, index) {
  if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
    throw IndexOutOfBoundsException_init_$Create$_0('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
  return _this__u8e3s4[index];
}
function planPanels(input) {
  var sheet = input.sheet;
  var stock = new SheetStock('sheet', num(sheet.length), num(sheet.width), VOID, VOID, sheet.grain == true ? Grain_ALONG_LENGTH_getInstance() : Grain_NONE_getInstance());
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = list(input.parts);
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var _iterator__ex2g4s = this_0.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var tmp = 'p' + i;
    var tmp_0 = num(item.length);
    var tmp_1 = num(item.width);
    var tmp_2 = numberToInt(num(item.quantity, 1.0));
    var tmp_3 = item.label;
    var tmp0_safe_receiver = (!(tmp_3 == null) ? typeof tmp_3 === 'string' : false) ? tmp_3 : null;
    var tmp_4;
    if (tmp0_safe_receiver == null) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_5;
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(tmp0_safe_receiver)) {
        tmp_5 = tmp0_safe_receiver;
      } else {
        tmp_5 = null;
      }
      tmp_4 = tmp_5;
    }
    var tmp1_elvis_lhs = tmp_4;
    var tmp$ret$2 = new PanelPart(tmp, tmp_0, tmp_1, tmp_2, tmp1_elvis_lhs == null ? '' + (i + 1 | 0) : tmp1_elvis_lhs, item.grain == true ? Grain_ALONG_LENGTH_getInstance() : Grain_NONE_getInstance());
    destination.l(tmp$ret$2);
  }
  var parts = destination;
  var tmp_6 = num(input.kerf, 3.2);
  var tmp_7 = Companion_instance_11.oc(num(input.trim));
  var tmp_8 = num(input.minOffcutLength, 200.0);
  var tmp_9 = num(input.minOffcutWidth, 100.0);
  var tmp_10 = input.thorough == true ? Effort_THOROUGH_getInstance() : Effort_NORMAL_getInstance();
  var tmp0_subject = input.firstCut;
  var settings = new PanelSettings(tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, VOID, tmp0_subject == 'length' ? CutDirection_ALONG_LENGTH_getInstance() : tmp0_subject == 'width' ? CutDirection_ALONG_WIDTH_getInstance() : null, input.priority == 'cuts' ? Priority_FEWEST_CUTS_getInstance() : Priority_LEAST_WASTE_getInstance());
  var result = PanelOptimizer_instance.pc(listOf(stock), parts, settings);
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(parts, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = parts.e();
  while (_iterator__ex2g4s_0.f()) {
    var element = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element.qc_1, element.uc_1);
    destination_0.k2(pair.r7_1, pair.s7_1);
  }
  var labels = destination_0;
  var out = obj();
  out.sheetCount = result.gd();
  out.utilization = result.hd();
  out.totalArea = result.id();
  out.usedArea = result.jd();
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s_1 = result.kd().e();
  while (_iterator__ex2g4s_1.f()) {
    var element_0 = _iterator__ex2g4s_1.g();
    var tmp_11 = sum;
    sum = tmp_11 + element_0.pd();
  }
  out.offcutArea = sum;
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var _iterator__ex2g4s_2 = result.dd_1.e();
  while (_iterator__ex2g4s_2.f()) {
    var element_1 = _iterator__ex2g4s_2.g();
    var tmp_12 = sum_0;
    sum_0 = tmp_12 + element_1.sd_1.h() | 0;
  }
  out.cutCount = sum_0;
  out.cutLength = result.ud();
  // Inline function 'kotlin.collections.map' call
  var this_1 = result.dd_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_3 = this_1.e();
  while (_iterator__ex2g4s_3.f()) {
    var item_0 = _iterator__ex2g4s_3.g();
    var o = obj();
    o.length = item_0.qd_1.wd_1;
    o.width = item_0.qd_1.xd_1;
    o.utilization = item_0.hd();
    // Inline function 'kotlin.collections.sumOf' call
    var sum_1 = 0;
    var _iterator__ex2g4s_4 = item_0.td_1.e();
    while (_iterator__ex2g4s_4.f()) {
      var element_2 = _iterator__ex2g4s_4.g();
      var tmp_13 = sum_1;
      sum_1 = tmp_13 + element_2.pd();
    }
    o.offcutArea = sum_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = item_0.rd_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_5 = this_2.e();
    while (_iterator__ex2g4s_5.f()) {
      var item_1 = _iterator__ex2g4s_5.g();
      var q = obj();
      q.part = toInt(removePrefix(item_1.de_1, 'p'));
      q.label = item_1.ee_1;
      q.x = item_1.fe_1;
      q.y = item_1.ge_1;
      q.length = item_1.he_1;
      q.width = item_1.ie_1;
      q.rotated = item_1.je_1;
      destination_2.l(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.placements = copyToArray(destination_2);
    // Inline function 'kotlin.collections.map' call
    var this_3 = item_0.td_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s_6 = this_3.e();
    while (_iterator__ex2g4s_6.f()) {
      var item_2 = _iterator__ex2g4s_6.g();
      var q_0 = obj();
      q_0.x = item_2.ld_1;
      q_0.y = item_2.md_1;
      q_0.length = item_2.nd_1;
      q_0.width = item_2.od_1;
      destination_3.l(q_0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.offcuts = copyToArray(destination_3);
    // Inline function 'kotlin.collections.map' call
    var this_4 = item_0.sd_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var _iterator__ex2g4s_7 = this_4.e();
    while (_iterator__ex2g4s_7.f()) {
      var item_3 = _iterator__ex2g4s_7.g();
      var q_1 = obj();
      q_1.order = item_3.pe_1;
      q_1.alongLength = item_3.qe_1.equals(CutDirection_ALONG_LENGTH_getInstance());
      q_1.position = item_3.re_1;
      q_1.from = item_3.se_1;
      q_1.to = item_3.te_1;
      destination_4.l(q_1);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.cuts = copyToArray(destination_4);
    destination_1.l(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.sheets = copyToArray(destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_5 = result.ed_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
  var _iterator__ex2g4s_8 = this_5.e();
  while (_iterator__ex2g4s_8.f()) {
    var item_4 = _iterator__ex2g4s_8.g();
    var q_2 = obj();
    var tmp0_elvis_lhs = labels.a1(item_4.ye_1);
    q_2.label = tmp0_elvis_lhs == null ? item_4.ze_1 : tmp0_elvis_lhs;
    q_2.count = item_4.af_1;
    q_2.reason = item_4.bf_1.e1_1;
    destination_5.l(q_2);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.unplaced = copyToArray(destination_5);
  return out;
}
function planBars(input) {
  var stock = new BarStock('bar', num(input.stock.length));
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = list(input.parts);
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var _iterator__ex2g4s = this_0.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var tmp = 'p' + i;
    var tmp_0 = num(item.length);
    var tmp_1 = numberToInt(num(item.quantity, 1.0));
    var tmp_2 = item.label;
    var tmp0_safe_receiver = (!(tmp_2 == null) ? typeof tmp_2 === 'string' : false) ? tmp_2 : null;
    var tmp_3;
    if (tmp0_safe_receiver == null) {
      tmp_3 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_4;
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(tmp0_safe_receiver)) {
        tmp_4 = tmp0_safe_receiver;
      } else {
        tmp_4 = null;
      }
      tmp_3 = tmp_4;
    }
    var tmp1_elvis_lhs = tmp_3;
    var tmp$ret$2 = new LinearPart(tmp, tmp_0, tmp_1, tmp1_elvis_lhs == null ? '' + (i + 1 | 0) : tmp1_elvis_lhs);
    destination.l(tmp$ret$2);
  }
  var parts = destination;
  var trim = num(input.trim);
  var settings = new LinearSettings(num(input.kerf, 3.2), trim, trim, num(input.minOffcutLength, 300.0));
  var result = LinearOptimizer_instance.df(listOf(stock), parts, settings);
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(parts, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = parts.e();
  while (_iterator__ex2g4s_0.f()) {
    var element = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element.ef_1, element.hf_1);
    destination_0.k2(pair.r7_1, pair.s7_1);
  }
  var labels = destination_0;
  var out = obj();
  out.barCount = result.lf();
  out.utilization = result.hd();
  out.totalLength = result.mf();
  out.usedLength = result.nf();
  // Inline function 'kotlin.collections.map' call
  var this_1 = result.jf_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_1 = this_1.e();
  while (_iterator__ex2g4s_1.f()) {
    var item_0 = _iterator__ex2g4s_1.g();
    var o = obj();
    o.length = item_0.uf_1.pf_1;
    o.utilization = item_0.hd();
    o.leftover = item_0.xf_1;
    o.reusableOffcut = item_0.yf_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = item_0.vf_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_2 = this_2.e();
    while (_iterator__ex2g4s_2.f()) {
      var item_1 = _iterator__ex2g4s_2.g();
      var q = obj();
      q.part = toInt(removePrefix(item_1.zf_1, 'p'));
      q.label = item_1.ag_1;
      q.start = item_1.bg_1;
      q.length = item_1.cg_1;
      destination_2.l(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.pieces = copyToArray(destination_2);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_3 = item_0.wf_1;
    o.cuts = copyToArray(this_3);
    destination_1.l(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.bars = copyToArray(destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_4 = result.kf_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
  var _iterator__ex2g4s_3 = this_4.e();
  while (_iterator__ex2g4s_3.f()) {
    var item_2 = _iterator__ex2g4s_3.g();
    var q_0 = obj();
    var tmp0_elvis_lhs = labels.a1(item_2.ye_1);
    q_0.label = tmp0_elvis_lhs == null ? item_2.ze_1 : tmp0_elvis_lhs;
    q_0.count = item_2.af_1;
    q_0.reason = item_2.bf_1.e1_1;
    destination_3.l(q_0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.unplaced = copyToArray(destination_3);
  return out;
}
function planTiles(input) {
  var w = num(input.width);
  var h = num(input.height);
  var nw = num(input.notchW);
  var nh = num(input.notchH);
  var tmp;
  if (nw > 0 && nh > 0 && nw < w && nh < h) {
    tmp = Companion_instance_25.eg(w, h, nw, nh);
  } else {
    tmp = Companion_instance_25.dg(w, h);
  }
  var surface = tmp;
  var tile = new Tile(num(input.tileL), num(input.tileW), num(input.joint, 2.0));
  var tmp_0 = input.pattern;
  var pattern;
  switch ((!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : null) {
    case 'half':
      pattern = Pattern_BRICK_HALF_getInstance();
      break;
    case 'third':
      pattern = Pattern_BRICK_THIRD_getInstance();
      break;
    default:
      pattern = Pattern_STRAIGHT_getInstance();
      break;
  }
  var tmp_1 = input.start;
  var start;
  switch ((!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : null) {
    case 'corner':
      start = Start_CORNER_getInstance();
      break;
    case 'center':
      start = Start_CENTER_getInstance();
      break;
    default:
      start = Start_AUTO_getInstance();
      break;
  }
  var layout = Planner_instance.hg(surface, tile, new LayoutSettings(pattern, start, num(input.kerf, 2.0)));
  // Inline function 'kotlin.takeIf' call
  var this_0 = numberToInt(num(input.perBox));
  var tmp_2;
  if (this_0 > 0) {
    tmp_2 = this_0;
  } else {
    tmp_2 = null;
  }
  var perBox = tmp_2;
  var est = Estimator_instance.ig(layout, new Materials(num(input.breakage, 5.0), perBox));
  var out = obj();
  out.areaM2 = est.jg_1;
  out.fullTiles = est.kg_1;
  out.cutTiles = est.lg_1;
  out.tilesForCuts = est.mg_1;
  out.tilesNeeded = est.ng_1;
  out.tilesToBuy = est.og_1;
  var tmp2_elvis_lhs = est.pg_1;
  out.boxes = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  out.adhesiveKg = est.qg_1;
  out.groutKg = est.rg_1;
  out.originX = layout.xg_1;
  out.originY = layout.yg_1;
  // Inline function 'kotlin.collections.map' call
  var this_1 = surface.ah_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s = this_1.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var tmp$ret$4 = planTiles$rect(item);
    destination.l(tmp$ret$4);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.areas = copyToArray(destination);
  // Inline function 'kotlin.collections.map' call
  var this_2 = est.tg_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_0 = this_2.e();
  while (_iterator__ex2g4s_0.f()) {
    var item_0 = _iterator__ex2g4s_0.g();
    var o = obj();
    o.length = item_0.ch_1;
    o.width = item_0.dh_1;
    o.count = item_0.eh_1;
    o.notched = item_0.fh_1;
    destination_0.l(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.cuts = copyToArray(destination_0);
  // Inline function 'kotlin.collections.map' call
  var this_3 = take(layout.zg_1, 3000);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var _iterator__ex2g4s_1 = this_3.e();
  while (_iterator__ex2g4s_1.f()) {
    var item_1 = _iterator__ex2g4s_1.g();
    var o_0 = obj();
    o_0.tile = planTiles$rect(item_1.gh_1);
    o_0.full = item_1.ih();
    o_0.gap = item_1.jh();
    // Inline function 'kotlin.collections.map' call
    var this_4 = item_1.hh_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var _iterator__ex2g4s_2 = this_4.e();
    while (_iterator__ex2g4s_2.f()) {
      var item_2 = _iterator__ex2g4s_2.g();
      var tmp$ret$15 = planTiles$rect(item_2);
      destination_2.l(tmp$ret$15);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o_0.pieces = copyToArray(destination_2);
    destination_1.l(o_0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.tiles = copyToArray(destination_1);
  out.tileCount = layout.zg_1.h();
  return out;
}
function frameSystems() {
  // Inline function 'kotlin.collections.map' call
  var this_0 = Presets_getInstance().rh_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var o = obj();
    o.id = item.sh_1;
    o.name = item.th_1;
    o.material = item.uh_1.e1_1;
    o.verified = item.zh_1;
    o.installGap = item.ci_1;
    o.weldPerEnd = item.bi_1;
    // Inline function 'kotlin.collections.map' call
    var this_1 = item.ai_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_0 = this_1.e();
    while (_iterator__ex2g4s_0.f()) {
      var item_0 = _iterator__ex2g4s_0.g();
      var tmp$ret$5 = item_0.e1_1;
      destination_0.l(tmp$ret$5);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.cautions = copyToArray(destination_0);
    // Inline function 'kotlin.collections.map' call
    var this_2 = item.vh_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_1 = this_2.e();
    while (_iterator__ex2g4s_1.f()) {
      var item_1 = _iterator__ex2g4s_1.g();
      var q = obj();
      q.key = item_1.di_1;
      q.name = item_1.ei_1;
      q.barLength = item_1.fi_1;
      destination_1.l(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.profiles = copyToArray(destination_1);
    // Inline function 'kotlin.collections.map' call
    var this_3 = item.wh_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s_2 = this_3.e();
    while (_iterator__ex2g4s_2.f()) {
      var item_2 = _iterator__ex2g4s_2.g();
      var q_0 = obj();
      q_0.id = item_2.ii_1;
      q_0.name = item_2.ji_1;
      q_0.minWidth = item_2.ni_1 + 2 * item.ci_1;
      q_0.maxWidth = item_2.pi_1 + 2 * item.ci_1;
      q_0.minHeight = item_2.oi_1 + 2 * item.ci_1;
      q_0.maxHeight = item_2.qi_1 + 2 * item.ci_1;
      destination_2.l(q_0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.types = copyToArray(destination_2);
    destination.l(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function planFrame(input) {
  var F = FrameCalculator_instance;
  var tmp0 = Presets_getInstance().rh_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      var tmp = input.system;
      if (element.sh_1 === ((!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : null)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var preset = tmp0_elvis_lhs == null ? first(Presets_getInstance().rh_1) : tmp0_elvis_lhs;
  var tmp1_installGap = coerceIn(num(input.installGap, preset.ci_1), 0.0, 100.0);
  var tmp2_weldPerEnd = coerceIn(num(input.weldPerEnd, preset.bi_1), 0.0, 20.0);
  var system = preset.ri(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp2_weldPerEnd, tmp1_installGap);
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = list(input.openings);
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var _iterator__ex2g4s_0 = this_0.e();
  while (_iterator__ex2g4s_0.f()) {
    var item = _iterator__ex2g4s_0.g();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var tmp_0 = 'o' + i;
    var tmp_1 = item.label;
    var tmp0_safe_receiver = (!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : null;
    var tmp_2;
    if (tmp0_safe_receiver == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_3;
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(tmp0_safe_receiver)) {
        tmp_3 = tmp0_safe_receiver;
      } else {
        tmp_3 = null;
      }
      tmp_2 = tmp_3;
    }
    var tmp1_elvis_lhs = tmp_2;
    var tmp_4 = tmp1_elvis_lhs == null ? '#' + (i + 1 | 0) : tmp1_elvis_lhs;
    var tmp_5 = num(item.width);
    var tmp_6 = num(item.height);
    var tmp_7 = numberToInt(num(item.quantity, 1.0));
    var tmp_8 = item.type;
    var tmp2_elvis_lhs = (!(tmp_8 == null) ? typeof tmp_8 === 'string' : false) ? tmp_8 : null;
    var tmp$ret$4 = new Opening(tmp_0, tmp_4, tmp_5, tmp_6, tmp_7, tmp2_elvis_lhs == null ? first(system.wh_1).ii_1 : tmp2_elvis_lhs);
    destination.l(tmp$ret$4);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = destination.e();
  while (_iterator__ex2g4s_1.f()) {
    var element_0 = _iterator__ex2g4s_1.g();
    if (element_0.ui_1 > 0 && element_0.vi_1 > 0) {
      destination_0.l(element_0);
    }
  }
  var openings = destination_0;
  var cutList = F.yi(system, openings);
  var trim = coerceIn(num(input.trim), 0.0, 200.0);
  var result = F.zi(system, cutList, new LinearSettings(num(input.kerf, 4.0), trim, trim));
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(openings, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_1 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_2 = openings.e();
  while (_iterator__ex2g4s_2.f()) {
    var element_1 = _iterator__ex2g4s_2.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element_1.si_1, toInt(removePrefix(element_1.si_1, 'o')));
    destination_1.k2(pair.r7_1, pair.s7_1);
  }
  var rowOf = destination_1;
  var out = obj();
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_2 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_3 = openings.e();
  while (_iterator__ex2g4s_3.f()) {
    var element_2 = _iterator__ex2g4s_3.g();
    var tmp0_0 = cutList.dj_1;
    var tmp$ret$18;
    $l$block_1: {
      // Inline function 'kotlin.collections.none' call
      var tmp_9;
      if (isInterface(tmp0_0, Collection)) {
        tmp_9 = tmp0_0.m();
      } else {
        tmp_9 = false;
      }
      if (tmp_9) {
        tmp$ret$18 = true;
        break $l$block_1;
      }
      var _iterator__ex2g4s_4 = tmp0_0.e();
      while (_iterator__ex2g4s_4.f()) {
        var element_3 = _iterator__ex2g4s_4.g();
        if (element_3.fj_1 === element_2.si_1) {
          tmp$ret$18 = false;
          break $l$block_1;
        }
      }
      tmp$ret$18 = true;
    }
    if (tmp$ret$18) {
      destination_2.l(element_2);
    }
  }
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s_5 = destination_2.e();
  while (_iterator__ex2g4s_5.f()) {
    var element_4 = _iterator__ex2g4s_5.g();
    var tmp_10 = sum;
    sum = tmp_10 + element_4.wi_1 | 0;
  }
  out.windowCount = sum;
  out.barCount = result.lf();
  out.glassArea = cutList.jj();
  // Inline function 'kotlin.collections.map' call
  var this_1 = cutList.ej_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_6 = this_1.e();
  while (_iterator__ex2g4s_6.f()) {
    var item_0 = _iterator__ex2g4s_6.g();
    var tmp$ret$24 = item_0.e1_1;
    destination_3.l(tmp$ret$24);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.cautions = copyToArray(destination_3);
  // Inline function 'kotlin.collections.map' call
  var this_2 = cutList.dj_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_7 = this_2.e();
  while (_iterator__ex2g4s_7.f()) {
    var item_1 = _iterator__ex2g4s_7.g();
    var q = obj();
    q.label = item_1.gj_1;
    var tmp0_elvis_lhs_0 = rowOf.a1(item_1.fj_1);
    q.row = tmp0_elvis_lhs_0 == null ? -1 : tmp0_elvis_lhs_0;
    q.kind = item_1.hj_1.e1_1;
    q.detail = item_1.ij_1;
    destination_4.l(q);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.problems = copyToArray(destination_4);
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0_1 = system.vh_1;
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination_5 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_8 = tmp0_1.e();
  while (_iterator__ex2g4s_8.f()) {
    var element_5 = _iterator__ex2g4s_8.g();
    var tmp$ret$34;
    $l$block_2: {
      // Inline function 'kotlin.collections.filter' call
      var tmp0_2 = cutList.aj_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination_6 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_9 = tmp0_2.e();
      while (_iterator__ex2g4s_9.f()) {
        var element_6 = _iterator__ex2g4s_9.g();
        if (element_6.nj_1 === element_5.di_1) {
          destination_6.l(element_6);
        }
      }
      var lines = destination_6;
      if (lines.m()) {
        tmp$ret$34 = null;
        break $l$block_2;
      }
      var q_0 = obj();
      q_0.key = element_5.di_1;
      q_0.name = element_5.ei_1;
      q_0.barLength = element_5.fi_1;
      // Inline function 'kotlin.collections.groupBy' call
      // Inline function 'kotlin.collections.groupByTo' call
      var destination_7 = LinkedHashMap_init_$Create$();
      var _iterator__ex2g4s_10 = lines.e();
      while (_iterator__ex2g4s_10.f()) {
        var element_7 = _iterator__ex2g4s_10.g();
        var key = new Triple(element_7.mj_1, element_7.oj_1, element_7.qj_1);
        // Inline function 'kotlin.collections.getOrPut' call
        var value = destination_7.a1(key);
        var tmp_11;
        if (value == null) {
          var answer = ArrayList_init_$Create$();
          destination_7.k2(key, answer);
          tmp_11 = answer;
        } else {
          tmp_11 = value;
        }
        var list_0 = tmp_11;
        list_0.l(element_7);
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_8 = ArrayList_init_$Create$_0(destination_7.h());
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_11 = destination_7.d1().e();
      while (_iterator__ex2g4s_11.f()) {
        var item_2 = _iterator__ex2g4s_11.g();
        // Inline function 'kotlin.collections.component1' call
        var k = item_2.w();
        // Inline function 'kotlin.collections.component2' call
        var ls = item_2.x();
        var c = obj();
        c.piece = k.j9_1;
        c.length = k.k9_1;
        c.cut = k.l9_1.e1_1;
        // Inline function 'kotlin.collections.sumOf' call
        var sum_0 = 0;
        var _iterator__ex2g4s_12 = ls.e();
        while (_iterator__ex2g4s_12.f()) {
          var element_8 = _iterator__ex2g4s_12.g();
          var tmp_12 = sum_0;
          sum_0 = tmp_12 + element_8.pj_1 | 0;
        }
        c.quantity = sum_0;
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_9 = ArrayList_init_$Create$_0(collectionSizeOrDefault(ls, 10));
        var _iterator__ex2g4s_13 = ls.e();
        while (_iterator__ex2g4s_13.f()) {
          var item_3 = _iterator__ex2g4s_13.g();
          var tmp$ret$53 = item_3.lj_1;
          destination_9.l(tmp$ret$53);
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        var this_3 = distinct(destination_9);
        c.openings = copyToArray(this_3);
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_10 = ArrayList_init_$Create$_0(collectionSizeOrDefault(ls, 10));
        var _iterator__ex2g4s_14 = ls.e();
        while (_iterator__ex2g4s_14.f()) {
          var item_4 = _iterator__ex2g4s_14.g();
          var tmp0_elvis_lhs_1 = rowOf.a1(item_4.kj_1);
          var tmp$ret$57 = tmp0_elvis_lhs_1 == null ? 0 : tmp0_elvis_lhs_1;
          destination_10.l(tmp$ret$57);
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        var this_4 = distinct(destination_10);
        c.rows = copyToArray(this_4);
        destination_8.l(c);
      }
      // Inline function 'kotlin.collections.sortedByDescending' call
      // Inline function 'kotlin.comparisons.compareByDescending' call
      var tmp_13 = planFrame$lambda;
      var tmp$ret$60 = new sam$kotlin_Comparator$0_0(tmp_13);
      // Inline function 'kotlin.collections.toTypedArray' call
      var this_5 = sortedWith(destination_8, tmp$ret$60);
      q_0.cuts = copyToArray(this_5);
      // Inline function 'kotlin.collections.filter' call
      var tmp0_3 = result.jf_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination_11 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_15 = tmp0_3.e();
      while (_iterator__ex2g4s_15.f()) {
        var element_9 = _iterator__ex2g4s_15.g();
        if (element_9.uf_1.of_1 === element_5.di_1) {
          destination_11.l(element_9);
        }
      }
      var bars = destination_11;
      q_0.count = bars.h();
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_12 = ArrayList_init_$Create$_0(collectionSizeOrDefault(bars, 10));
      var _iterator__ex2g4s_16 = bars.e();
      while (_iterator__ex2g4s_16.f()) {
        var item_5 = _iterator__ex2g4s_16.g();
        var o = obj();
        o.length = item_5.uf_1.pf_1;
        o.utilization = item_5.hd();
        o.leftover = item_5.xf_1;
        o.reusableOffcut = item_5.yf_1;
        // Inline function 'kotlin.collections.map' call
        var this_6 = item_5.vf_1;
        // Inline function 'kotlin.collections.mapTo' call
        var destination_13 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
        var _iterator__ex2g4s_17 = this_6.e();
        while (_iterator__ex2g4s_17.f()) {
          var item_6 = _iterator__ex2g4s_17.g();
          var line = cutList.aj_1.n(toInt(removePrefix(item_6.zf_1, 'p')));
          var x = obj();
          var tmp0_elvis_lhs_2 = rowOf.a1(line.kj_1);
          x.row = tmp0_elvis_lhs_2 == null ? 0 : tmp0_elvis_lhs_2;
          x.piece = line.mj_1;
          x.opening = line.lj_1;
          x.start = item_6.bg_1;
          x.length = item_6.cg_1;
          destination_13.l(x);
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        o.pieces = copyToArray(destination_13);
        destination_12.l(o);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      q_0.bars = copyToArray(destination_12);
      tmp$ret$34 = q_0;
    }
    var tmp0_safe_receiver_0 = tmp$ret$34;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination_5.l(tmp0_safe_receiver_0);
    }
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.profiles = copyToArray(destination_5);
  // Inline function 'kotlin.collections.map' call
  var this_7 = cutList.bj_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_14 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
  var _iterator__ex2g4s_18 = this_7.e();
  while (_iterator__ex2g4s_18.f()) {
    var item_7 = _iterator__ex2g4s_18.g();
    var q_1 = obj();
    q_1.opening = item_7.tj_1;
    var tmp0_elvis_lhs_3 = rowOf.a1(item_7.sj_1);
    q_1.row = tmp0_elvis_lhs_3 == null ? 0 : tmp0_elvis_lhs_3;
    q_1.name = item_7.uj_1;
    q_1.width = item_7.vj_1;
    q_1.height = item_7.wj_1;
    q_1.quantity = item_7.xj_1;
    destination_14.l(q_1);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.glass = copyToArray(destination_14);
  // Inline function 'kotlin.collections.map' call
  var this_8 = cutList.cj_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_15 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
  var _iterator__ex2g4s_19 = this_8.e();
  while (_iterator__ex2g4s_19.f()) {
    var item_8 = _iterator__ex2g4s_19.g();
    var q_2 = obj();
    q_2.name = item_8.yj_1;
    q_2.unit = item_8.zj_1.e1_1;
    q_2.amount = item_8.ak_1;
    destination_15.l(q_2);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.accessories = copyToArray(destination_15);
  // Inline function 'kotlin.collections.map' call
  var this_9 = result.kf_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_16 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_9, 10));
  var _iterator__ex2g4s_20 = this_9.e();
  while (_iterator__ex2g4s_20.f()) {
    var item_9 = _iterator__ex2g4s_20.g();
    var q_3 = obj();
    q_3.label = item_9.ze_1;
    q_3.count = item_9.af_1;
    destination_16.l(q_3);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.unplaced = copyToArray(destination_16);
  return out;
}
function obj() {
  return {};
}
function num(value, fallback) {
  fallback = fallback === VOID ? 0.0 : fallback;
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp;
  if (value == null) {
    return fallback;
  } else {
    tmp = value;
  }
  var d = tmp;
  return isNaN_0(d) ? fallback : d;
}
function list(value) {
  var tmp;
  if (value == null || value == undefined) {
    tmp = emptyList();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = toList(value);
  }
  return tmp;
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.bk_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).z6 = function (a, b) {
  return this.bk_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).o1 = function () {
  return this.bk_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
  return hashCode_0(this.o1());
};
function planTiles$rect(r) {
  var o = obj();
  o.x = r.ck_1;
  o.y = r.dk_1;
  o.w = r.ek_1;
  o.h = r.fk_1;
  return o;
}
function planFrame$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp_0 = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  var tmp_1 = a.length;
  var tmp$ret$2 = (!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE();
  return compareValues(tmp_0, tmp$ret$2);
}
function node($this, x, y, w, h) {
  // Inline function 'kotlin.also' call
  var this_0 = new FreeRect(x, y, w, h, $this.qk_1.h());
  // Inline function 'kotlin.collections.plusAssign' call
  $this.qk_1.l(this_0);
  return this_0;
}
function splitFree($this, r, w, h, rule) {
  var lw = r.uk_1 - w;
  var lh = r.vk_1 - h;
  var tmp0_subject = $this.hk_1.dl_1;
  var tmp;
  switch (tmp0_subject == null ? -1 : tmp0_subject.f1_1) {
    case 0:
      // Inline function 'kotlin.takeIf' call

      var tmp_0;
      if (r.sk_1 <= 1.0E-6 && r.uk_1 >= $this.lk_1 - 1.0E-6) {
        tmp_0 = true;
      } else {
        tmp_0 = null;
      }

      tmp = tmp_0;
      break;
    case 1:
      // Inline function 'kotlin.takeIf' call

      var tmp_1;
      if (r.tk_1 <= 1.0E-6 && r.vk_1 >= $this.mk_1 - 1.0E-6) {
        tmp_1 = false;
      } else {
        tmp_1 = null;
      }

      tmp = tmp_1;
      break;
    case -1:
      tmp = null;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  var forced = tmp;
  var tmp_2;
  if (forced == null) {
    var tmp_3;
    switch (rule.f1_1) {
      case 0:
        tmp_3 = lw <= lh;
        break;
      case 1:
        tmp_3 = lw > lh;
        break;
      case 2:
        tmp_3 = w * lh > lw * h;
        break;
      case 3:
        tmp_3 = w * lh <= lw * h;
        break;
      case 4:
        tmp_3 = r.uk_1 <= r.vk_1;
        break;
      case 5:
        tmp_3 = r.uk_1 > r.vk_1;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    tmp_2 = tmp_3;
  } else {
    tmp_2 = forced;
  }
  var fullWidthFirst = tmp_2;
  var piece = r;
  if (fullWidthFirst) {
    if (lh > 1.0E-6) {
      var near = node($this, r.sk_1, r.tk_1, r.uk_1, h);
      var rest = node($this, r.sk_1, r.tk_1 + h, r.uk_1, lh);
      addCut($this, CutDirection_ALONG_LENGTH_getInstance(), r.tk_1 + h, r.sk_1, r.sk_1 + r.uk_1, piece, near, rest);
      piece = near;
    }
    if (lw > 1.0E-6) {
      var near_0 = node($this, r.sk_1, r.tk_1, w, h);
      var rest_0 = node($this, r.sk_1 + w, r.tk_1, lw, h);
      addCut($this, CutDirection_ALONG_WIDTH_getInstance(), r.sk_1 + w, r.tk_1, r.tk_1 + h, piece, near_0, rest_0);
    }
  } else {
    if (lw > 1.0E-6) {
      var near_1 = node($this, r.sk_1, r.tk_1, w, r.vk_1);
      var rest_1 = node($this, r.sk_1 + w, r.tk_1, lw, r.vk_1);
      addCut($this, CutDirection_ALONG_WIDTH_getInstance(), r.sk_1 + w, r.tk_1, r.tk_1 + r.vk_1, piece, near_1, rest_1);
      piece = near_1;
    }
    if (lh > 1.0E-6) {
      var near_2 = node($this, r.sk_1, r.tk_1, w, h);
      var rest_2 = node($this, r.sk_1, r.tk_1 + h, w, lh);
      addCut($this, CutDirection_ALONG_LENGTH_getInstance(), r.tk_1 + h, r.sk_1, r.sk_1 + w, piece, near_2, rest_2);
    }
  }
}
function addCut($this, direction, boundary, from, to, piece, near, rest) {
  var tmp0 = $this.pk_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new RawCut(direction, boundary, from, to, piece.wk_1, near.wk_1, rest.wk_1);
  tmp0.l(element);
  if (rest.uk_1 > $this.ik_1 + 1.0E-6 && rest.vk_1 > $this.ik_1 + 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    $this.nk_1.l(rest);
  }
}
function sequence($this) {
  // Inline function 'kotlin.collections.associateBy' call
  var this_0 = $this.pk_1;
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s = this_0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp$ret$2 = element.jl_1;
    destination.k2(tmp$ret$2, element);
  }
  var byNode = destination;
  var out = ArrayList_init_$Create$_0($this.pk_1.h());
  sequence$visit(byNode, $this, out, 0, 1);
  return out;
}
function Companion_9() {
  Companion_instance_9 = this;
  var tmp = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp.ml_1 = booleanArrayOf([false, true]);
  var tmp_0 = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp_0.nl_1 = booleanArrayOf([false]);
}
var Companion_instance_9;
function Companion_getInstance_9() {
  if (Companion_instance_9 == null)
    new Companion_9();
  return Companion_instance_9;
}
function sam$kotlin_Comparator$0_1(function_0) {
  this.ol_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).z6 = function (a, b) {
  return this.ol_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).o1 = function () {
  return this.ol_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
  return hashCode_0(this.o1());
};
function sam$kotlin_Comparator$0_2(function_0) {
  this.pl_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_2).z6 = function (a, b) {
  return this.pl_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).o1 = function () {
  return this.pl_1;
};
protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
  return hashCode_0(this.o1());
};
function GuillotineSheet$toLayout$lambda(this$0) {
  return function (it) {
    return new Offcut(this$0.jk_1 + it.sk_1, this$0.kk_1 + it.tk_1, it.uk_1 - this$0.ik_1, it.vk_1 - this$0.ik_1);
  };
}
function GuillotineSheet$toLayout$lambda_0(this$0) {
  return function (o) {
    var tmp0 = o.nd_1;
    // Inline function 'kotlin.math.max' call
    var b = o.od_1;
    var long = Math.max(tmp0, b);
    var tmp0_0 = o.nd_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = o.od_1;
    var short = Math.min(tmp0_0, b_0);
    return long + 1.0E-6 >= this$0.hk_1.zk_1 && short + 1.0E-6 >= this$0.hk_1.al_1;
  };
}
function GuillotineSheet$toLayout$lambda_1(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.pd();
  var tmp$ret$2 = a.pd();
  return compareValues(tmp, tmp$ret$2);
}
function sequence$visit$collect(byNode, direction, group, strips, n) {
  var c = byNode.a1(n);
  if (!(c == null) && c.fl_1.equals(direction)) {
    // Inline function 'kotlin.collections.plusAssign' call
    group.l(c);
    sequence$visit$collect(byNode, direction, group, strips, c.kl_1);
    sequence$visit$collect(byNode, direction, group, strips, c.ll_1);
  } else {
    // Inline function 'kotlin.collections.plusAssign' call
    strips.l(n);
  }
}
function GuillotineSheet$sequence$visit$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.gl_1;
  var tmp$ret$2 = b.gl_1;
  return compareValues(tmp, tmp$ret$2);
}
function GuillotineSheet$sequence$visit$lambda_0($alongY, this$0) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = $alongY ? this$0.qk_1.n(a).tk_1 : this$0.qk_1.n(a).sk_1;
    var tmp$ret$2 = $alongY ? this$0.qk_1.n(b).tk_1 : this$0.qk_1.n(b).sk_1;
    return compareValues(tmp, tmp$ret$2);
  };
}
function sequence$visit(byNode, this$0, out, node, stage) {
  var tmp0_safe_receiver = byNode.a1(node);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.fl_1;
  var tmp;
  if (tmp1_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp1_elvis_lhs;
  }
  var direction = tmp;
  var group = ArrayList_init_$Create$();
  var strips = ArrayList_init_$Create$();
  sequence$visit$collect(byNode, direction, group, strips, node);
  // Inline function 'kotlin.collections.sortBy' call
  if (group.h() > 1) {
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_0 = GuillotineSheet$sequence$visit$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0_2(tmp_0);
    sortWith_0(group, tmp$ret$1);
  }
  var rect = this$0.qk_1.n(node);
  var alongY = direction.equals(CutDirection_ALONG_LENGTH_getInstance());
  var axisOrigin = alongY ? this$0.kk_1 : this$0.jk_1;
  var otherOrigin = alongY ? this$0.jk_1 : this$0.kk_1;
  var start = alongY ? rect.tk_1 : rect.sk_1;
  var end = start + (alongY ? rect.vk_1 : rect.uk_1);
  var _iterator__ex2g4s = group.e();
  while (_iterator__ex2g4s.f()) {
    var c = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Cut(out.h() + 1 | 0, direction, axisOrigin + c.gl_1 - this$0.ik_1 / 2, otherOrigin + c.hl_1, otherOrigin + c.il_1 - this$0.ik_1, stage, axisOrigin + start, axisOrigin + end - this$0.ik_1, c.gl_1 - this$0.ik_1 - start);
    out.l(element);
    start = c.gl_1;
  }
  // Inline function 'kotlin.collections.sortBy' call
  if (strips.h() > 1) {
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_1 = GuillotineSheet$sequence$visit$lambda_0(alongY, this$0);
    var tmp$ret$4 = new sam$kotlin_Comparator$0_2(tmp_1);
    sortWith_0(strips, tmp$ret$4);
  }
  var _iterator__ex2g4s_0 = strips.e();
  while (_iterator__ex2g4s_0.f()) {
    var strip = _iterator__ex2g4s_0.g();
    sequence$visit(byNode, this$0, out, strip, stage + 1 | 0);
  }
}
function GuillotineSheet(stock, settings) {
  Companion_getInstance_9();
  this.gk_1 = stock;
  this.hk_1 = settings;
  this.ik_1 = this.hk_1.xk_1;
  this.jk_1 = this.hk_1.yk_1.ql_1;
  this.kk_1 = this.hk_1.yk_1.sl_1;
  this.lk_1 = this.gk_1.wd_1 - this.hk_1.yk_1.ql_1 - this.hk_1.yk_1.rl_1 + this.ik_1;
  this.mk_1 = this.gk_1.xd_1 - this.hk_1.yk_1.sl_1 - this.hk_1.yk_1.tl_1 + this.ik_1;
  this.nk_1 = ArrayList_init_$Create$();
  this.ok_1 = ArrayList_init_$Create$();
  this.pk_1 = ArrayList_init_$Create$();
  this.qk_1 = ArrayList_init_$Create$();
  this.rk_1 = 0.0;
  var root = node(this, 0.0, 0.0, this.lk_1, this.mk_1);
  if (this.lk_1 > this.ik_1 + 1.0E-6 && this.mk_1 > this.ik_1 + 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.nk_1.l(root);
  }
}
protoOf(GuillotineSheet).ul = function () {
  return this.ok_1.h();
};
protoOf(GuillotineSheet).vl = function (part) {
  return !(part.vc_1.equals(Grain_ALONG_LENGTH_getInstance()) && this.gk_1.ae_1.equals(Grain_ALONG_LENGTH_getInstance()));
};
protoOf(GuillotineSheet).wl = function (part) {
  var tmp0_elvis_lhs = firstOrNull(this.nk_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var r = tmp;
  var w = part.rc_1 + this.ik_1;
  var h = part.sc_1 + this.ik_1;
  if (w <= r.uk_1 + 1.0E-6 && h <= r.vk_1 + 1.0E-6)
    return true;
  return this.vl(part) && h <= r.uk_1 + 1.0E-6 && w <= r.vk_1 + 1.0E-6;
};
protoOf(GuillotineSheet).xl = function (part, choice, split) {
  var pw = part.rc_1 + this.ik_1;
  var ph = part.sc_1 + this.ik_1;
  var tmp;
  if (this.vl(part)) {
    // Inline function 'kotlin.math.abs' call
    var x = part.rc_1 - part.sc_1;
    tmp = Math.abs(x) > 1.0E-6;
  } else {
    tmp = false;
  }
  var rotatable = tmp;
  var bestIndex = -1;
  var bestRotated = false;
  var best1 = 1.7976931348623157E308;
  var best2 = 1.7976931348623157E308;
  var inductionVariable = 0;
  var last = this.nk_1.h() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var r = this.nk_1.n(i);
      var indexedObject = rotatable ? Companion_getInstance_9().ml_1 : Companion_getInstance_9().nl_1;
      var inductionVariable_0 = 0;
      var last_0 = indexedObject.length;
      $l$loop: while (inductionVariable_0 < last_0) {
        var rotated = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var w = rotated ? ph : pw;
        var h = rotated ? pw : ph;
        if (w > r.uk_1 + 1.0E-6 || h > r.vk_1 + 1.0E-6)
          continue $l$loop;
        var lw = r.uk_1 - w;
        var lh = r.vk_1 - h;
        var s1;
        var s2;
        switch (choice.f1_1) {
          case 0:
            s1 = r.uk_1 * r.vk_1 - w * h;
            // Inline function 'kotlin.math.min' call

            s2 = Math.min(lw, lh);
            break;
          case 1:
            // Inline function 'kotlin.math.min' call

            s1 = Math.min(lw, lh);
            // Inline function 'kotlin.math.max' call

            s2 = Math.max(lw, lh);
            break;
          case 2:
            // Inline function 'kotlin.math.max' call

            s1 = Math.max(lw, lh);
            // Inline function 'kotlin.math.min' call

            s2 = Math.min(lw, lh);
            break;
          case 3:
            s1 = r.tk_1;
            s2 = r.sk_1;
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        if (s1 < best1 - 1.0E-6 || (s1 <= best1 + 1.0E-6 && s2 < best2 - 1.0E-6)) {
          best1 = s1;
          best2 = s2;
          bestIndex = i;
          bestRotated = rotated;
        }
      }
    }
     while (inductionVariable <= last);
  if (bestIndex < 0)
    return false;
  var r_0 = this.nk_1.z1(bestIndex);
  var w_0 = bestRotated ? ph : pw;
  var h_0 = bestRotated ? pw : ph;
  var x_0 = this.jk_1 + r_0.sk_1;
  var y = this.kk_1 + r_0.tk_1;
  var tmp0 = this.ok_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Placement(part.qc_1, part.uc_1, x_0, y, bestRotated ? part.sc_1 : part.rc_1, bestRotated ? part.rc_1 : part.sc_1, bestRotated, part.yc_1, part.zc_1, Shapes_instance.yl(part.ad_1, x_0, y, part.sc_1, bestRotated), part.bd_1, part.cd_1);
  tmp0.l(element);
  this.rk_1 = this.rk_1 + part.rc_1 * part.sc_1;
  splitFree(this, r_0, w_0, h_0, split);
  return true;
};
protoOf(GuillotineSheet).zl = function () {
  var tmp = asSequence(this.nk_1);
  var tmp_0 = map(tmp, GuillotineSheet$toLayout$lambda(this));
  // Inline function 'kotlin.sequences.sortedByDescending' call
  var this_0 = filter(tmp_0, GuillotineSheet$toLayout$lambda_0(this));
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = GuillotineSheet$toLayout$lambda_1;
  var tmp$ret$1 = new sam$kotlin_Comparator$0_1(tmp_1);
  var tmp$ret$0 = sortedWith_0(this_0, tmp$ret$1);
  var offcuts = toList_1(tmp$ret$0);
  return new SheetLayout(this.gk_1, toList_0(this.ok_1), sequence(this), offcuts);
};
function FreeRect(x, y, w, h, node) {
  this.sk_1 = x;
  this.tk_1 = y;
  this.uk_1 = w;
  this.vk_1 = h;
  this.wk_1 = node;
}
protoOf(FreeRect).toString = function () {
  return 'FreeRect(x=' + this.sk_1 + ', y=' + this.tk_1 + ', w=' + this.uk_1 + ', h=' + this.vk_1 + ', node=' + this.wk_1 + ')';
};
protoOf(FreeRect).hashCode = function () {
  var result = getNumberHashCode(this.sk_1);
  result = imul_0(result, 31) + getNumberHashCode(this.tk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.uk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.vk_1) | 0;
  result = imul_0(result, 31) + this.wk_1 | 0;
  return result;
};
protoOf(FreeRect).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof FreeRect))
    return false;
  if (!equals(this.sk_1, other.sk_1))
    return false;
  if (!equals(this.tk_1, other.tk_1))
    return false;
  if (!equals(this.uk_1, other.uk_1))
    return false;
  if (!equals(this.vk_1, other.vk_1))
    return false;
  if (!(this.wk_1 === other.wk_1))
    return false;
  return true;
};
function RawCut(direction, boundary, from, to, node, near, rest) {
  this.fl_1 = direction;
  this.gl_1 = boundary;
  this.hl_1 = from;
  this.il_1 = to;
  this.jl_1 = node;
  this.kl_1 = near;
  this.ll_1 = rest;
}
var FreeChoice_BEST_AREA_instance;
var FreeChoice_BEST_SHORT_SIDE_instance;
var FreeChoice_BEST_LONG_SIDE_instance;
var FreeChoice_TOP_LEFT_instance;
function values() {
  return [FreeChoice_BEST_AREA_getInstance(), FreeChoice_BEST_SHORT_SIDE_getInstance(), FreeChoice_BEST_LONG_SIDE_getInstance(), FreeChoice_TOP_LEFT_getInstance()];
}
function get_entries() {
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var FreeChoice_entriesInitialized;
function FreeChoice_initEntries() {
  if (FreeChoice_entriesInitialized)
    return Unit_instance;
  FreeChoice_entriesInitialized = true;
  FreeChoice_BEST_AREA_instance = new FreeChoice('BEST_AREA', 0);
  FreeChoice_BEST_SHORT_SIDE_instance = new FreeChoice('BEST_SHORT_SIDE', 1);
  FreeChoice_BEST_LONG_SIDE_instance = new FreeChoice('BEST_LONG_SIDE', 2);
  FreeChoice_TOP_LEFT_instance = new FreeChoice('TOP_LEFT', 3);
}
var $ENTRIES;
function FreeChoice(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var SplitRule_SHORTER_LEFTOVER_AXIS_instance;
var SplitRule_LONGER_LEFTOVER_AXIS_instance;
var SplitRule_MIN_AREA_instance;
var SplitRule_MAX_AREA_instance;
var SplitRule_SHORTER_AXIS_instance;
var SplitRule_LONGER_AXIS_instance;
function values_0() {
  return [SplitRule_SHORTER_LEFTOVER_AXIS_getInstance(), SplitRule_LONGER_LEFTOVER_AXIS_getInstance(), SplitRule_MIN_AREA_getInstance(), SplitRule_MAX_AREA_getInstance(), SplitRule_SHORTER_AXIS_getInstance(), SplitRule_LONGER_AXIS_getInstance()];
}
function get_entries_0() {
  if ($ENTRIES_0 == null)
    $ENTRIES_0 = enumEntries(values_0());
  return $ENTRIES_0;
}
var SplitRule_entriesInitialized;
function SplitRule_initEntries() {
  if (SplitRule_entriesInitialized)
    return Unit_instance;
  SplitRule_entriesInitialized = true;
  SplitRule_SHORTER_LEFTOVER_AXIS_instance = new SplitRule('SHORTER_LEFTOVER_AXIS', 0);
  SplitRule_LONGER_LEFTOVER_AXIS_instance = new SplitRule('LONGER_LEFTOVER_AXIS', 1);
  SplitRule_MIN_AREA_instance = new SplitRule('MIN_AREA', 2);
  SplitRule_MAX_AREA_instance = new SplitRule('MAX_AREA', 3);
  SplitRule_SHORTER_AXIS_instance = new SplitRule('SHORTER_AXIS', 4);
  SplitRule_LONGER_AXIS_instance = new SplitRule('LONGER_AXIS', 5);
}
var $ENTRIES_0;
function SplitRule(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function FreeChoice_BEST_AREA_getInstance() {
  FreeChoice_initEntries();
  return FreeChoice_BEST_AREA_instance;
}
function FreeChoice_BEST_SHORT_SIDE_getInstance() {
  FreeChoice_initEntries();
  return FreeChoice_BEST_SHORT_SIDE_instance;
}
function FreeChoice_BEST_LONG_SIDE_getInstance() {
  FreeChoice_initEntries();
  return FreeChoice_BEST_LONG_SIDE_instance;
}
function FreeChoice_TOP_LEFT_getInstance() {
  FreeChoice_initEntries();
  return FreeChoice_TOP_LEFT_instance;
}
function SplitRule_SHORTER_LEFTOVER_AXIS_getInstance() {
  SplitRule_initEntries();
  return SplitRule_SHORTER_LEFTOVER_AXIS_instance;
}
function SplitRule_LONGER_LEFTOVER_AXIS_getInstance() {
  SplitRule_initEntries();
  return SplitRule_LONGER_LEFTOVER_AXIS_instance;
}
function SplitRule_MIN_AREA_getInstance() {
  SplitRule_initEntries();
  return SplitRule_MIN_AREA_instance;
}
function SplitRule_MAX_AREA_getInstance() {
  SplitRule_initEntries();
  return SplitRule_MAX_AREA_instance;
}
function SplitRule_SHORTER_AXIS_getInstance() {
  SplitRule_initEntries();
  return SplitRule_SHORTER_AXIS_instance;
}
function SplitRule_LONGER_AXIS_getInstance() {
  SplitRule_initEntries();
  return SplitRule_LONGER_AXIS_instance;
}
function BarStock(id, length, quantity, costPerBar, isOffcut, material) {
  quantity = quantity === VOID ? null : quantity;
  costPerBar = costPerBar === VOID ? 0.0 : costPerBar;
  isOffcut = isOffcut === VOID ? false : isOffcut;
  material = material === VOID ? '' : material;
  this.of_1 = id;
  this.pf_1 = length;
  this.qf_1 = quantity;
  this.rf_1 = costPerBar;
  this.sf_1 = isOffcut;
  this.tf_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.pf_1 > 0)) {
    var message = 'Boy pozitif olmal\u0131: ' + this.of_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.qf_1 == null || this.qf_1 >= 0)) {
    var message_0 = 'Adet negatif olamaz: ' + this.of_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(BarStock).am = function (id, length, quantity, costPerBar, isOffcut, material) {
  return new BarStock(id, length, quantity, costPerBar, isOffcut, material);
};
protoOf(BarStock).bm = function (id, length, quantity, costPerBar, isOffcut, material, $super) {
  id = id === VOID ? this.of_1 : id;
  length = length === VOID ? this.pf_1 : length;
  quantity = quantity === VOID ? this.qf_1 : quantity;
  costPerBar = costPerBar === VOID ? this.rf_1 : costPerBar;
  isOffcut = isOffcut === VOID ? this.sf_1 : isOffcut;
  material = material === VOID ? this.tf_1 : material;
  return $super === VOID ? this.am(id, length, quantity, costPerBar, isOffcut, material) : $super.am.call(this, id, length, quantity, costPerBar, isOffcut, material);
};
protoOf(BarStock).toString = function () {
  return 'BarStock(id=' + this.of_1 + ', length=' + this.pf_1 + ', quantity=' + this.qf_1 + ', costPerBar=' + this.rf_1 + ', isOffcut=' + this.sf_1 + ', material=' + this.tf_1 + ')';
};
protoOf(BarStock).hashCode = function () {
  var result = getStringHashCode(this.of_1);
  result = imul_0(result, 31) + getNumberHashCode(this.pf_1) | 0;
  result = imul_0(result, 31) + (this.qf_1 == null ? 0 : this.qf_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.rf_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.sf_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.tf_1) | 0;
  return result;
};
protoOf(BarStock).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarStock))
    return false;
  if (!(this.of_1 === other.of_1))
    return false;
  if (!equals(this.pf_1, other.pf_1))
    return false;
  if (!(this.qf_1 == other.qf_1))
    return false;
  if (!equals(this.rf_1, other.rf_1))
    return false;
  if (!(this.sf_1 === other.sf_1))
    return false;
  if (!(this.tf_1 === other.tf_1))
    return false;
  return true;
};
function LinearPart(id, length, quantity, label, material) {
  quantity = quantity === VOID ? 1 : quantity;
  label = label === VOID ? id : label;
  material = material === VOID ? null : material;
  this.ef_1 = id;
  this.ff_1 = length;
  this.gf_1 = quantity;
  this.hf_1 = label;
  this.if_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.ff_1 > 0)) {
    var message = 'Par\xE7a boyu pozitif olmal\u0131: ' + this.ef_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.gf_1 >= 0)) {
    var message_0 = 'Par\xE7a adedi negatif olamaz: ' + this.ef_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(LinearPart).toString = function () {
  return 'LinearPart(id=' + this.ef_1 + ', length=' + this.ff_1 + ', quantity=' + this.gf_1 + ', label=' + this.hf_1 + ', material=' + this.if_1 + ')';
};
protoOf(LinearPart).hashCode = function () {
  var result = getStringHashCode(this.ef_1);
  result = imul_0(result, 31) + getNumberHashCode(this.ff_1) | 0;
  result = imul_0(result, 31) + this.gf_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.hf_1) | 0;
  result = imul_0(result, 31) + (this.if_1 == null ? 0 : getStringHashCode(this.if_1)) | 0;
  return result;
};
protoOf(LinearPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearPart))
    return false;
  if (!(this.ef_1 === other.ef_1))
    return false;
  if (!equals(this.ff_1, other.ff_1))
    return false;
  if (!(this.gf_1 === other.gf_1))
    return false;
  if (!(this.hf_1 === other.hf_1))
    return false;
  if (!(this.if_1 == other.if_1))
    return false;
  return true;
};
function LinearSettings(kerf, trimStart, trimEnd, minOffcutLength) {
  kerf = kerf === VOID ? 3.0 : kerf;
  trimStart = trimStart === VOID ? 0.0 : trimStart;
  trimEnd = trimEnd === VOID ? 0.0 : trimEnd;
  minOffcutLength = minOffcutLength === VOID ? 300.0 : minOffcutLength;
  this.cm_1 = kerf;
  this.dm_1 = trimStart;
  this.em_1 = trimEnd;
  this.fm_1 = minOffcutLength;
  // Inline function 'kotlin.require' call
  if (!(this.cm_1 >= 0 && this.dm_1 >= 0 && this.em_1 >= 0)) {
    var message = 'Paylar negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(LinearSettings).toString = function () {
  return 'LinearSettings(kerf=' + this.cm_1 + ', trimStart=' + this.dm_1 + ', trimEnd=' + this.em_1 + ', minOffcutLength=' + this.fm_1 + ')';
};
protoOf(LinearSettings).hashCode = function () {
  var result = getNumberHashCode(this.cm_1);
  result = imul_0(result, 31) + getNumberHashCode(this.dm_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.em_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fm_1) | 0;
  return result;
};
protoOf(LinearSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearSettings))
    return false;
  if (!equals(this.cm_1, other.cm_1))
    return false;
  if (!equals(this.dm_1, other.dm_1))
    return false;
  if (!equals(this.em_1, other.em_1))
    return false;
  if (!equals(this.fm_1, other.fm_1))
    return false;
  return true;
};
function BarPiece(partId, label, start, length) {
  this.zf_1 = partId;
  this.ag_1 = label;
  this.bg_1 = start;
  this.cg_1 = length;
}
protoOf(BarPiece).toString = function () {
  return 'BarPiece(partId=' + this.zf_1 + ', label=' + this.ag_1 + ', start=' + this.bg_1 + ', length=' + this.cg_1 + ')';
};
protoOf(BarPiece).hashCode = function () {
  var result = getStringHashCode(this.zf_1);
  result = imul_0(result, 31) + getStringHashCode(this.ag_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.bg_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.cg_1) | 0;
  return result;
};
protoOf(BarPiece).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarPiece))
    return false;
  if (!(this.zf_1 === other.zf_1))
    return false;
  if (!(this.ag_1 === other.ag_1))
    return false;
  if (!equals(this.bg_1, other.bg_1))
    return false;
  if (!equals(this.cg_1, other.cg_1))
    return false;
  return true;
};
function BarLayout(stock, pieces, cutPositions, leftover, reusableOffcut) {
  this.uf_1 = stock;
  this.vf_1 = pieces;
  this.wf_1 = cutPositions;
  this.xf_1 = leftover;
  this.yf_1 = reusableOffcut;
}
protoOf(BarLayout).nf = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.vf_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.cg_1;
  }
  return sum;
};
protoOf(BarLayout).hd = function () {
  return this.nf() / this.uf_1.pf_1;
};
protoOf(BarLayout).toString = function () {
  return 'BarLayout(stock=' + this.uf_1.toString() + ', pieces=' + toString_1(this.vf_1) + ', cutPositions=' + toString_1(this.wf_1) + ', leftover=' + this.xf_1 + ', reusableOffcut=' + this.yf_1 + ')';
};
protoOf(BarLayout).hashCode = function () {
  var result = this.uf_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.vf_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.wf_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.xf_1) | 0;
  result = imul_0(result, 31) + (this.yf_1 == null ? 0 : getNumberHashCode(this.yf_1)) | 0;
  return result;
};
protoOf(BarLayout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarLayout))
    return false;
  if (!this.uf_1.equals(other.uf_1))
    return false;
  if (!equals(this.vf_1, other.vf_1))
    return false;
  if (!equals(this.wf_1, other.wf_1))
    return false;
  if (!equals(this.xf_1, other.xf_1))
    return false;
  if (!equals(this.yf_1, other.yf_1))
    return false;
  return true;
};
function LinearResult(bars, unplaced) {
  this.jf_1 = bars;
  this.kf_1 = unplaced;
}
protoOf(LinearResult).lf = function () {
  return this.jf_1.h();
};
protoOf(LinearResult).mf = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.jf_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.uf_1.pf_1;
  }
  return sum;
};
protoOf(LinearResult).nf = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.jf_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.nf();
  }
  return sum;
};
protoOf(LinearResult).hd = function () {
  return this.mf() > 0 ? this.nf() / this.mf() : 0.0;
};
protoOf(LinearResult).toString = function () {
  return 'LinearResult(bars=' + toString_1(this.jf_1) + ', unplaced=' + toString_1(this.kf_1) + ')';
};
protoOf(LinearResult).hashCode = function () {
  var result = hashCode_0(this.jf_1);
  result = imul_0(result, 31) + hashCode_0(this.kf_1) | 0;
  return result;
};
protoOf(LinearResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearResult))
    return false;
  if (!equals(this.jf_1, other.jf_1))
    return false;
  if (!equals(this.kf_1, other.kf_1))
    return false;
  return true;
};
function optimizeGroup($this, stocks, parts, settings) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = stocks.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (element.qf_1 == null || element.qf_1 > 0) {
      destination.l(element);
    }
  }
  var usable = destination;
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = usable.e();
    if (!iterator.f()) {
      tmp$ret$3 = null;
      break $l$block;
    }
    var it = iterator.g();
    var maxValue = capacity(LinearOptimizer_instance, it, settings);
    while (iterator.f()) {
      var it_0 = iterator.g();
      var v = capacity(LinearOptimizer_instance, it_0, settings);
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    tmp$ret$3 = maxValue;
  }
  var tmp0_elvis_lhs = tmp$ret$3;
  var longest = tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = parts.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    if (element_0.gf_1 > 0 && element_0.ff_1 + settings.cm_1 > longest + 1.0E-6) {
      destination_0.l(element_0);
    }
  }
  var tooLong = destination_0;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = parts.e();
  while (_iterator__ex2g4s_1.f()) {
    var element_1 = _iterator__ex2g4s_1.g();
    if (element_1.gf_1 > 0 && !tooLong.u(element_1)) {
      destination_1.l(element_1);
    }
  }
  var active = destination_1;
  var bestFill = runBestFill($this, usable, active, settings);
  var firstFit = runFirstFitDecreasing($this, usable, active, settings);
  var chosen = compare_0($this, bestFill, firstFit, usable) <= 0 ? bestFill : firstFit;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(tooLong, 10));
  var _iterator__ex2g4s_2 = tooLong.e();
  while (_iterator__ex2g4s_2.f()) {
    var item = _iterator__ex2g4s_2.g();
    var tmp$ret$15 = new UnplacedPart(item.ef_1, item.hf_1, item.gf_1, UnplacedReason_TOO_LARGE_getInstance());
    destination_2.l(tmp$ret$15);
  }
  var tmp = destination_2;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = chosen.hm_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination_3 = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_3 = tmp0.d1().e();
  while (_iterator__ex2g4s_3.f()) {
    var element_2 = _iterator__ex2g4s_3.g();
    if (element_2.x() > 0) {
      destination_3.k2(element_2.w(), element_2.x());
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(destination_3.h());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_4 = destination_3.d1().e();
  while (_iterator__ex2g4s_4.f()) {
    var item_0 = _iterator__ex2g4s_4.g();
    // Inline function 'kotlin.collections.component1' call
    var part = item_0.w();
    // Inline function 'kotlin.collections.component2' call
    var count = item_0.x();
    var tmp$ret$23 = new UnplacedPart(part.ef_1, part.hf_1, count, UnplacedReason_NO_STOCK_LEFT_getInstance());
    destination_4.l(tmp$ret$23);
  }
  var unplaced = plus(tmp, destination_4);
  // Inline function 'kotlin.collections.map' call
  var this_0 = chosen.gm_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s_5 = this_0.e();
  while (_iterator__ex2g4s_5.f()) {
    var item_1 = _iterator__ex2g4s_5.g();
    var tmp$ret$28 = layout(LinearOptimizer_instance, item_1.r7_1, item_1.s7_1, settings);
    destination_5.l(tmp$ret$28);
  }
  return new LinearResult(destination_5, unplaced);
}
function capacity($this, stock, s) {
  return stock.pf_1 - s.dm_1 - s.em_1 + s.cm_1;
}
function Run(bars, remaining) {
  this.gm_1 = bars;
  this.hm_1 = remaining;
}
function stockOrder($this, stocks) {
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = LinearOptimizer$stockOrder$lambda;
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_4(tmp);
  var tmp_0 = LinearOptimizer$stockOrder$lambda_0(this_0);
  // Inline function 'kotlin.comparisons.thenBy' call
  var this_1 = new sam$kotlin_Comparator$0_4(tmp_0);
  var tmp_1 = LinearOptimizer$stockOrder$lambda_1(this_1);
  var tmp$ret$2 = new sam$kotlin_Comparator$0_4(tmp_1);
  return sortedWith(stocks, tmp$ret$2);
}
function runBestFill($this, stocks, parts, s) {
  // Inline function 'kotlin.apply' call
  var this_0 = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = parts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    this_0.k2(element, element.gf_1);
  }
  var remaining = this_0;
  // Inline function 'kotlin.apply' call
  var this_1 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = stocks.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    this_1.k2(element_0.of_1, element_0.qf_1);
  }
  var counts = this_1;
  var bars = ArrayList_init_$Create$();
  $l$loop_2: while (true) {
    var tmp0 = remaining.c1();
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.m();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$8 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_1 = tmp0.e();
      while (_iterator__ex2g4s_1.f()) {
        var element_1 = _iterator__ex2g4s_1.g();
        if (element_1 > 0) {
          tmp$ret$8 = true;
          break $l$block_0;
        }
      }
      tmp$ret$8 = false;
    }
    if (!tmp$ret$8) {
      break $l$loop_2;
    }
    var best = null;
    var bestUsed = 0.0;
    var _iterator__ex2g4s_2 = stockOrder($this, stocks).e();
    $l$loop_1: while (_iterator__ex2g4s_2.f()) {
      var stock = _iterator__ex2g4s_2.g();
      var left = counts.a1(stock.of_1);
      if (!(left == null) && left <= 0)
        continue $l$loop_1;
      var chosen = fillBar($this, capacity($this, stock, s), remaining, s.cm_1);
      if (chosen.m())
        continue $l$loop_1;
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var _iterator__ex2g4s_3 = chosen.e();
      while (_iterator__ex2g4s_3.f()) {
        var element_2 = _iterator__ex2g4s_3.g();
        var tmp_0 = sum;
        sum = tmp_0 + element_2.ff_1;
      }
      var used = sum;
      var current = best;
      var better = current == null ? true : !(current.r7_1.sf_1 === stock.sf_1) ? stock.sf_1 : used / stock.pf_1 > bestUsed / current.r7_1.pf_1 + 1.0E-6;
      if (better) {
        best = to(stock, chosen);
        bestUsed = used;
      }
    }
    var tmp0_elvis_lhs = best;
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      break $l$loop_2;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var pick = tmp_1;
    // Inline function 'kotlin.collections.plusAssign' call
    bars.l(pick);
    var tmp1_safe_receiver = counts.a1(pick.r7_1.of_1);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp2 = pick.r7_1.of_1;
      // Inline function 'kotlin.collections.set' call
      var value = tmp1_safe_receiver - 1 | 0;
      counts.k2(tmp2, value);
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_4 = pick.s7_1.e();
    while (_iterator__ex2g4s_4.f()) {
      var element_3 = _iterator__ex2g4s_4.g();
      // Inline function 'kotlin.collections.set' call
      var value_0 = getValue(remaining, element_3) - 1 | 0;
      remaining.k2(element_3, value_0);
    }
  }
  return new Run(bars, remaining);
}
function fillBar($this, capacity, remaining, kerf) {
  // Inline function 'kotlin.math.floor' call
  var x = capacity * 10.0 + 1.0E-6;
  var tmp$ret$0 = Math.floor(x);
  var cap = numberToInt(tmp$ret$0);
  if (cap <= 0)
    return emptyList();
  var groups = ArrayList_init_$Create$();
  var weights = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = remaining.d1().e();
  $l$loop_0: while (_iterator__ex2g4s.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.component1' call
    var part = _destruct__k2r9zo.w();
    // Inline function 'kotlin.collections.component2' call
    var count = _destruct__k2r9zo.x();
    if (count <= 0)
      continue $l$loop_0;
    // Inline function 'kotlin.math.ceil' call
    var x_0 = (part.ff_1 + kerf) * 10.0 - 1.0E-6;
    var tmp$ret$4 = Math.ceil(x_0);
    var w = numberToInt(tmp$ret$4);
    if (w > cap)
      continue $l$loop_0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = cap / w | 0;
    var left = Math.min(count, b);
    var chunk = 1;
    while (left > 0) {
      var tmp0 = chunk;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = left;
      var take = Math.min(tmp0, b_0);
      // Inline function 'kotlin.collections.plusAssign' call
      var element = to(part, take);
      groups.l(element);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = imul_0(w, take);
      weights.l(element_0);
      left = left - take | 0;
      chunk = imul_0(chunk, 2);
    }
  }
  if (groups.m())
    return emptyList();
  var tmp = 0;
  var tmp_0 = cap + 1 | 0;
  var tmp_1 = new Int32Array(tmp_0);
  while (tmp < tmp_0) {
    tmp_1[tmp] = -1;
    tmp = tmp + 1 | 0;
  }
  var prev = tmp_1;
  var tmp_2 = 0;
  var tmp_3 = cap + 1 | 0;
  var tmp_4 = new Int32Array(tmp_3);
  while (tmp_2 < tmp_3) {
    tmp_4[tmp_2] = -1;
    tmp_2 = tmp_2 + 1 | 0;
  }
  var via = tmp_4;
  prev[0] = 0;
  var bestC = 0;
  var inductionVariable = 0;
  var last = groups.h() - 1 | 0;
  if (inductionVariable <= last)
    $l$loop_1: do {
      var g = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var w_0 = weights.n(g);
      var inductionVariable_0 = cap;
      if (w_0 <= inductionVariable_0)
        do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          if (prev[c] === -1 && ((c - w_0 | 0) === 0 || !(prev[c - w_0 | 0] === -1))) {
            prev[c] = c - w_0 | 0;
            via[c] = g;
            if (c > bestC)
              bestC = c;
          }
        }
         while (!(c === w_0));
    }
     while (bestC !== cap && inductionVariable <= last);
  var chosen = ArrayList_init_$Create$();
  var c_0 = bestC;
  while (c_0 > 0) {
    var _destruct__k2r9zo_0 = groups.n(via[c_0]);
    var part_0 = _destruct__k2r9zo_0.t7();
    var take_0 = _destruct__k2r9zo_0.u7();
    // Inline function 'kotlin.repeat' call
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < take_0)
      do {
        var index = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        chosen.l(part_0);
      }
       while (inductionVariable_1 < take_0);
    c_0 = prev[c_0];
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_5 = LinearOptimizer$fillBar$lambda;
  var tmp$ret$15 = new sam$kotlin_Comparator$0_5(tmp_5);
  return sortedWith(chosen, tmp$ret$15);
}
function runFirstFitDecreasing($this, stocks, parts, s) {
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = parts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = element.gf_1;
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.l(element);
      }
       while (inductionVariable < size);
    var list_0 = list;
    addAll(destination, list_0);
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = LinearOptimizer$runFirstFitDecreasing$lambda;
  var tmp$ret$9 = new sam$kotlin_Comparator$0_6(tmp);
  var instances = sortedWith(destination, tmp$ret$9);
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = stocks.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    this_0.k2(element_0.of_1, element_0.qf_1);
  }
  var counts = this_0;
  var open = ArrayList_init_$Create$();
  var remaining = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_1 = instances.e();
  $l$loop_0: while (_iterator__ex2g4s_1.f()) {
    var part = _iterator__ex2g4s_1.g();
    var need = part.ff_1 + s.cm_1;
    var tmp$ret$14;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_2 = open.e();
      while (_iterator__ex2g4s_2.f()) {
        var element_1 = _iterator__ex2g4s_2.g();
        if (element_1.l9_1[0] + 1.0E-6 >= need) {
          tmp$ret$14 = element_1;
          break $l$block;
        }
      }
      tmp$ret$14 = null;
    }
    var bar = tmp$ret$14;
    if (!(bar == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      bar.k9_1.l(part);
      var _array__4zh2yp = bar.l9_1;
      _array__4zh2yp[0] = _array__4zh2yp[0] - need;
      continue $l$loop_0;
    }
    var tmp0 = stockOrder($this, stocks);
    var tmp$ret$17;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_3 = tmp0.e();
      while (_iterator__ex2g4s_3.f()) {
        var element_2 = _iterator__ex2g4s_3.g();
        var left = counts.a1(element_2.of_1);
        if ((left == null || left > 0) && capacity(LinearOptimizer_instance, element_2, s) + 1.0E-6 >= need) {
          tmp$ret$17 = element_2;
          break $l$block_0;
        }
      }
      tmp$ret$17 = null;
    }
    var stock = tmp$ret$17;
    if (stock == null) {
      var tmp0_elvis_lhs = remaining.a1(part);
      // Inline function 'kotlin.collections.set' call
      var value = (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) + 1 | 0;
      remaining.k2(part, value);
      continue $l$loop_0;
    }
    var tmp1_safe_receiver = counts.a1(stock.of_1);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp2 = stock.of_1;
      // Inline function 'kotlin.collections.set' call
      var value_0 = tmp1_safe_receiver - 1 | 0;
      counts.k2(tmp2, value_0);
    }
    var tmp_0 = arrayListOf([part]);
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp$ret$23 = new Float64Array([capacity($this, stock, s) - need]);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_3 = new Triple(stock, tmp_0, tmp$ret$23);
    open.l(element_3);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(open, 10));
  var _iterator__ex2g4s_4 = open.e();
  while (_iterator__ex2g4s_4.f()) {
    var item = _iterator__ex2g4s_4.g();
    var tmp$ret$27 = to(item.j9_1, toList_0(item.k9_1));
    destination_0.l(tmp$ret$27);
  }
  return new Run(destination_0, remaining);
}
function compare_0($this, a, b, stocks) {
  var ua = sum(a.hm_1.c1());
  var ub = sum(b.hm_1.c1());
  if (!(ua === ub))
    return compareTo(ua, ub);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = stocks.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.sf_1) {
      destination.l(element);
    }
  }
  // Inline function 'kotlin.let' call
  var tmp;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!destination.m()) {
    var tmp$ret$6;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_0;
      if (isInterface(destination, Collection)) {
        tmp_0 = destination.m();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$6 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = destination.e();
      while (_iterator__ex2g4s_0.f()) {
        var element_0 = _iterator__ex2g4s_0.g();
        if (!(element_0.rf_1 > 0)) {
          tmp$ret$6 = false;
          break $l$block_0;
        }
      }
      tmp$ret$6 = true;
    }
    tmp = tmp$ret$6;
  } else {
    tmp = false;
  }
  var costMode = tmp;
  var ma = compare$material(costMode, a);
  var mb = compare$material(costMode, b);
  if (ma < mb - 1.0E-6)
    return -1;
  if (ma > mb + 1.0E-6)
    return 1;
  return compareTo(compare$longestLeftover(b), compare$longestLeftover(a));
}
function layout($this, stock, parts, s) {
  var pieces = ArrayList_init_$Create$();
  var cuts = ArrayList_init_$Create$();
  var pos = s.dm_1;
  if (s.dm_1 > 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element = s.dm_1 - s.cm_1 / 2;
    cuts.l(element);
  }
  var usableEnd = stock.pf_1 - s.em_1;
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = LinearOptimizer$layout$lambda;
  var tmp$ret$2 = new sam$kotlin_Comparator$0_7(tmp);
  var _iterator__ex2g4s = sortedWith(parts, tmp$ret$2).e();
  while (_iterator__ex2g4s.f()) {
    var part = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = new BarPiece(part.ef_1, part.hf_1, pos, part.ff_1);
    pieces.l(element_0);
    pos = pos + part.ff_1;
    if (usableEnd - pos > 1.0E-6) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = pos + s.cm_1 / 2;
      cuts.l(element_1);
    }
    pos = pos + s.cm_1;
  }
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = stock.pf_1 - s.em_1 - pos;
  var leftover = Math.max(0.0, b);
  // Inline function 'kotlin.takeIf' call
  var tmp_0;
  if (leftover + 1.0E-6 >= s.fm_1) {
    tmp_0 = leftover;
  } else {
    tmp_0 = null;
  }
  var reusable = tmp_0;
  return new BarLayout(stock, pieces, cuts, leftover, reusable);
}
function sam$kotlin_Comparator$0_3(function_0) {
  this.im_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_3).z6 = function (a, b) {
  return this.im_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).o1 = function () {
  return this.im_1;
};
protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
  return hashCode_0(this.o1());
};
function sam$kotlin_Comparator$0_4(function_0) {
  this.jm_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_4).z6 = function (a, b) {
  return this.jm_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).o1 = function () {
  return this.jm_1;
};
protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_4).hashCode = function () {
  return hashCode_0(this.o1());
};
function sam$kotlin_Comparator$0_5(function_0) {
  this.km_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_5).z6 = function (a, b) {
  return this.km_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).o1 = function () {
  return this.km_1;
};
protoOf(sam$kotlin_Comparator$0_5).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_5).hashCode = function () {
  return hashCode_0(this.o1());
};
function sam$kotlin_Comparator$0_6(function_0) {
  this.lm_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_6).z6 = function (a, b) {
  return this.lm_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).o1 = function () {
  return this.lm_1;
};
protoOf(sam$kotlin_Comparator$0_6).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_6).hashCode = function () {
  return hashCode_0(this.o1());
};
function sam$kotlin_Comparator$0_7(function_0) {
  this.mm_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_7).z6 = function (a, b) {
  return this.mm_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).o1 = function () {
  return this.mm_1;
};
protoOf(sam$kotlin_Comparator$0_7).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_7).hashCode = function () {
  return hashCode_0(this.o1());
};
function LinearOptimizer$optimize$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.w() == null;
  var tmp$ret$2 = b.w() == null;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer$stockOrder$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.sf_1;
  var tmp$ret$2 = a.sf_1;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer$stockOrder$lambda_0($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp_0 = b.pf_1;
      var tmp$ret$2 = a.pf_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function LinearOptimizer$stockOrder$lambda_1($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp_0 = a.of_1;
      var tmp$ret$2 = b.of_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function LinearOptimizer$fillBar$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.ff_1;
  var tmp$ret$2 = a.ff_1;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer$runFirstFitDecreasing$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.ff_1;
  var tmp$ret$2 = a.ff_1;
  return compareValues(tmp, tmp$ret$2);
}
function compare$material(costMode, r) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = r.gm_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    var st = element.t7();
    sum = tmp + (costMode ? st.rf_1 : st.sf_1 ? 0.0 : st.pf_1);
  }
  return sum;
}
function compare$longestLeftover(r) {
  var tmp0 = r.gm_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = tmp0.e();
    if (!iterator.f()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var destruct = iterator.g();
    var st = destruct.t7();
    var ps = destruct.u7();
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = ps.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      var tmp = sum;
      sum = tmp + element.ff_1;
    }
    var tmp$ret$2 = sum;
    var maxValue = st.pf_1 - tmp$ret$2;
    while (iterator.f()) {
      var destruct_0 = iterator.g();
      var st_0 = destruct_0.t7();
      var ps_0 = destruct_0.u7();
      // Inline function 'kotlin.collections.sumOf' call
      var sum_0 = 0;
      var _iterator__ex2g4s_0 = ps_0.e();
      while (_iterator__ex2g4s_0.f()) {
        var element_0 = _iterator__ex2g4s_0.g();
        var tmp_0 = sum_0;
        sum_0 = tmp_0 + element_0.ff_1;
      }
      var tmp$ret$5 = sum_0;
      var v = st_0.pf_1 - tmp$ret$5;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    tmp$ret$0 = maxValue;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  return tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
}
function LinearOptimizer$layout$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.ff_1;
  var tmp$ret$2 = a.ff_1;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer() {
  this.cf_1 = 10.0;
}
protoOf(LinearOptimizer).df = function (stocks, parts, settings) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(parts, Collection)) {
      tmp = parts.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = parts.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (!(element.if_1 == null)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  if (tmp$ret$0)
    return optimizeGroup(this, stocks, parts, settings);
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = stocks.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    this_0.k2(element_0.of_1, element_0.qf_1);
  }
  var left = this_0;
  var bars = ArrayList_init_$Create$();
  var unplaced = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_1 = parts.e();
  while (_iterator__ex2g4s_1.f()) {
    var element_1 = _iterator__ex2g4s_1.g();
    var key = element_1.if_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp_0;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.k2(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    var list = tmp_0;
    list.l(element_1);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  var this_1 = destination.d1();
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = LinearOptimizer$optimize$lambda;
  var tmp$ret$12 = new sam$kotlin_Comparator$0_3(tmp_1);
  var _iterator__ex2g4s_2 = sortedWith(this_1, tmp$ret$12).e();
  $l$loop: while (_iterator__ex2g4s_2.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_2.g();
    // Inline function 'kotlin.collections.component1' call
    var material = _destruct__k2r9zo.w();
    // Inline function 'kotlin.collections.component2' call
    var group = _destruct__k2r9zo.x();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = stocks.e();
    while (_iterator__ex2g4s_3.f()) {
      var element_2 = _iterator__ex2g4s_3.g();
      if (material == null || element_2.tf_1 === material) {
        destination_0.l(element_2);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_4 = destination_0.e();
    while (_iterator__ex2g4s_4.f()) {
      var item = _iterator__ex2g4s_4.g();
      var tmp$ret$20 = item.bm(VOID, VOID, left.a1(item.of_1));
      destination_1.l(tmp$ret$20);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_1.e();
    while (_iterator__ex2g4s_5.f()) {
      var element_3 = _iterator__ex2g4s_5.g();
      if (element_3.qf_1 == null || element_3.qf_1 > 0) {
        destination_2.l(element_3);
      }
    }
    var candidates = destination_2;
    if (candidates.m()) {
      var tmp_2;
      var tmp$ret$24;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(stocks, Collection)) {
          tmp_3 = stocks.m();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$24 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_6 = stocks.e();
        while (_iterator__ex2g4s_6.f()) {
          var element_4 = _iterator__ex2g4s_6.g();
          if (material == null || element_4.tf_1 === material) {
            tmp$ret$24 = true;
            break $l$block_2;
          }
        }
        tmp$ret$24 = false;
      }
      if (tmp$ret$24) {
        tmp_2 = UnplacedReason_NO_STOCK_LEFT_getInstance();
      } else {
        tmp_2 = UnplacedReason_NO_MATCHING_STOCK_getInstance();
      }
      var reason = tmp_2;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_3 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_7 = group.e();
      while (_iterator__ex2g4s_7.f()) {
        var element_5 = _iterator__ex2g4s_7.g();
        if (element_5.gf_1 > 0) {
          destination_3.l(element_5);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_3, 10));
      var _iterator__ex2g4s_8 = destination_3.e();
      while (_iterator__ex2g4s_8.f()) {
        var item_0 = _iterator__ex2g4s_8.g();
        var tmp$ret$31 = new UnplacedPart(item_0.ef_1, item_0.hf_1, item_0.gf_1, reason);
        destination_4.l(tmp$ret$31);
      }
      // Inline function 'kotlin.collections.plusAssign' call
      addAll(unplaced, destination_4);
      continue $l$loop;
    }
    var result = optimizeGroup(this, candidates, group, settings);
    var _iterator__ex2g4s_9 = result.jf_1.e();
    while (_iterator__ex2g4s_9.f()) {
      var bar = _iterator__ex2g4s_9.g();
      var tmp0_safe_receiver = left.a1(bar.uf_1.of_1);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp2 = bar.uf_1.of_1;
        // Inline function 'kotlin.collections.set' call
        var value_0 = tmp0_safe_receiver - 1 | 0;
        left.k2(tmp2, value_0);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var elements = result.jf_1;
    addAll(bars, elements);
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_0 = result.kf_1;
    addAll(unplaced, elements_0);
  }
  return new LinearResult(bars, unplaced);
};
var LinearOptimizer_instance;
function LinearOptimizer_getInstance() {
  return LinearOptimizer_instance;
}
var Grain_NONE_instance;
var Grain_ALONG_LENGTH_instance;
var Grain_entriesInitialized;
function Grain_initEntries() {
  if (Grain_entriesInitialized)
    return Unit_instance;
  Grain_entriesInitialized = true;
  Grain_NONE_instance = new Grain('NONE', 0);
  Grain_ALONG_LENGTH_instance = new Grain('ALONG_LENGTH', 1);
}
function Grain(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_10() {
  Companion_instance_10 = this;
  this.nm_1 = new Edges();
  this.om_1 = new Edges(true, true, true, true);
}
var Companion_instance_10;
function Companion_getInstance_10() {
  if (Companion_instance_10 == null)
    new Companion_10();
  return Companion_instance_10;
}
function Edges(length1, length2, width1, width2) {
  Companion_getInstance_10();
  length1 = length1 === VOID ? false : length1;
  length2 = length2 === VOID ? false : length2;
  width1 = width1 === VOID ? false : width1;
  width2 = width2 === VOID ? false : width2;
  this.pm_1 = length1;
  this.qm_1 = length2;
  this.rm_1 = width1;
  this.sm_1 = width2;
}
protoOf(Edges).tm = function () {
  return (this.pm_1 ? 1 : 0) + (this.qm_1 ? 1 : 0) | 0;
};
protoOf(Edges).um = function () {
  return (this.rm_1 ? 1 : 0) + (this.sm_1 ? 1 : 0) | 0;
};
protoOf(Edges).vm = function () {
  return this.tm() + this.um() | 0;
};
protoOf(Edges).toString = function () {
  return 'Edges(length1=' + this.pm_1 + ', length2=' + this.qm_1 + ', width1=' + this.rm_1 + ', width2=' + this.sm_1 + ')';
};
protoOf(Edges).hashCode = function () {
  var result = getBooleanHashCode(this.pm_1);
  result = imul_0(result, 31) + getBooleanHashCode(this.qm_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.rm_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.sm_1) | 0;
  return result;
};
protoOf(Edges).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Edges))
    return false;
  if (!(this.pm_1 === other.pm_1))
    return false;
  if (!(this.qm_1 === other.qm_1))
    return false;
  if (!(this.rm_1 === other.rm_1))
    return false;
  if (!(this.sm_1 === other.sm_1))
    return false;
  return true;
};
function SheetStock(id, length, width, quantity, costPerSheet, grain, isOffcut, material) {
  quantity = quantity === VOID ? null : quantity;
  costPerSheet = costPerSheet === VOID ? 0.0 : costPerSheet;
  grain = grain === VOID ? Grain_NONE_getInstance() : grain;
  isOffcut = isOffcut === VOID ? false : isOffcut;
  material = material === VOID ? '' : material;
  this.vd_1 = id;
  this.wd_1 = length;
  this.xd_1 = width;
  this.yd_1 = quantity;
  this.zd_1 = costPerSheet;
  this.ae_1 = grain;
  this.be_1 = isOffcut;
  this.ce_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.wd_1 > 0 && this.xd_1 > 0)) {
    var message = 'Levha \xF6l\xE7\xFCleri pozitif olmal\u0131: ' + this.vd_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.yd_1 == null || this.yd_1 >= 0)) {
    var message_0 = 'Levha adedi negatif olamaz: ' + this.vd_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(SheetStock).wm = function (id, length, width, quantity, costPerSheet, grain, isOffcut, material) {
  return new SheetStock(id, length, width, quantity, costPerSheet, grain, isOffcut, material);
};
protoOf(SheetStock).xm = function (id, length, width, quantity, costPerSheet, grain, isOffcut, material, $super) {
  id = id === VOID ? this.vd_1 : id;
  length = length === VOID ? this.wd_1 : length;
  width = width === VOID ? this.xd_1 : width;
  quantity = quantity === VOID ? this.yd_1 : quantity;
  costPerSheet = costPerSheet === VOID ? this.zd_1 : costPerSheet;
  grain = grain === VOID ? this.ae_1 : grain;
  isOffcut = isOffcut === VOID ? this.be_1 : isOffcut;
  material = material === VOID ? this.ce_1 : material;
  return $super === VOID ? this.wm(id, length, width, quantity, costPerSheet, grain, isOffcut, material) : $super.wm.call(this, id, length, width, quantity, costPerSheet, grain, isOffcut, material);
};
protoOf(SheetStock).toString = function () {
  return 'SheetStock(id=' + this.vd_1 + ', length=' + this.wd_1 + ', width=' + this.xd_1 + ', quantity=' + this.yd_1 + ', costPerSheet=' + this.zd_1 + ', grain=' + this.ae_1.toString() + ', isOffcut=' + this.be_1 + ', material=' + this.ce_1 + ')';
};
protoOf(SheetStock).hashCode = function () {
  var result = getStringHashCode(this.vd_1);
  result = imul_0(result, 31) + getNumberHashCode(this.wd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.xd_1) | 0;
  result = imul_0(result, 31) + (this.yd_1 == null ? 0 : this.yd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.zd_1) | 0;
  result = imul_0(result, 31) + this.ae_1.hashCode() | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.be_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ce_1) | 0;
  return result;
};
protoOf(SheetStock).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof SheetStock))
    return false;
  if (!(this.vd_1 === other.vd_1))
    return false;
  if (!equals(this.wd_1, other.wd_1))
    return false;
  if (!equals(this.xd_1, other.xd_1))
    return false;
  if (!(this.yd_1 == other.yd_1))
    return false;
  if (!equals(this.zd_1, other.zd_1))
    return false;
  if (!this.ae_1.equals(other.ae_1))
    return false;
  if (!(this.be_1 === other.be_1))
    return false;
  if (!(this.ce_1 === other.ce_1))
    return false;
  return true;
};
function PanelPart(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) {
  quantity = quantity === VOID ? 1 : quantity;
  label = label === VOID ? id : label;
  grain = grain === VOID ? Grain_NONE_getInstance() : grain;
  edges = edges === VOID ? Companion_getInstance_10().nm_1 : edges;
  material = material === VOID ? null : material;
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  pieces = pieces === VOID ? 1 : pieces;
  outlines = outlines === VOID ? emptyList() : outlines;
  shapeLength = shapeLength === VOID ? length : shapeLength;
  shapeWidth = shapeWidth === VOID ? width : shapeWidth;
  this.qc_1 = id;
  this.rc_1 = length;
  this.sc_1 = width;
  this.tc_1 = quantity;
  this.uc_1 = label;
  this.vc_1 = grain;
  this.wc_1 = edges;
  this.xc_1 = material;
  this.yc_1 = shape;
  this.zc_1 = pieces;
  this.ad_1 = outlines;
  this.bd_1 = shapeLength;
  this.cd_1 = shapeWidth;
  // Inline function 'kotlin.require' call
  if (!(this.rc_1 > 0 && this.sc_1 > 0)) {
    var message = 'Par\xE7a \xF6l\xE7\xFCleri pozitif olmal\u0131: ' + this.qc_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.tc_1 >= 0)) {
    var message_0 = 'Par\xE7a adedi negatif olamaz: ' + this.qc_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  // Inline function 'kotlin.require' call
  if (!(this.zc_1 >= 1)) {
    var message_1 = 'Taslaktan en az bir par\xE7a \xE7\u0131kmal\u0131: ' + this.qc_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
  }
}
protoOf(PanelPart).ym = function (id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) {
  return new PanelPart(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth);
};
protoOf(PanelPart).zm = function (id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth, $super) {
  id = id === VOID ? this.qc_1 : id;
  length = length === VOID ? this.rc_1 : length;
  width = width === VOID ? this.sc_1 : width;
  quantity = quantity === VOID ? this.tc_1 : quantity;
  label = label === VOID ? this.uc_1 : label;
  grain = grain === VOID ? this.vc_1 : grain;
  edges = edges === VOID ? this.wc_1 : edges;
  material = material === VOID ? this.xc_1 : material;
  shape = shape === VOID ? this.yc_1 : shape;
  pieces = pieces === VOID ? this.zc_1 : pieces;
  outlines = outlines === VOID ? this.ad_1 : outlines;
  shapeLength = shapeLength === VOID ? this.bd_1 : shapeLength;
  shapeWidth = shapeWidth === VOID ? this.cd_1 : shapeWidth;
  return $super === VOID ? this.ym(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) : $super.ym.call(this, id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth);
};
protoOf(PanelPart).toString = function () {
  return 'PanelPart(id=' + this.qc_1 + ', length=' + this.rc_1 + ', width=' + this.sc_1 + ', quantity=' + this.tc_1 + ', label=' + this.uc_1 + ', grain=' + this.vc_1.toString() + ', edges=' + this.wc_1.toString() + ', material=' + this.xc_1 + ', shape=' + this.yc_1.toString() + ', pieces=' + this.zc_1 + ', outlines=' + toString_1(this.ad_1) + ', shapeLength=' + this.bd_1 + ', shapeWidth=' + this.cd_1 + ')';
};
protoOf(PanelPart).hashCode = function () {
  var result = getStringHashCode(this.qc_1);
  result = imul_0(result, 31) + getNumberHashCode(this.rc_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.sc_1) | 0;
  result = imul_0(result, 31) + this.tc_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.uc_1) | 0;
  result = imul_0(result, 31) + this.vc_1.hashCode() | 0;
  result = imul_0(result, 31) + this.wc_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.xc_1 == null ? 0 : getStringHashCode(this.xc_1)) | 0;
  result = imul_0(result, 31) + this.yc_1.hashCode() | 0;
  result = imul_0(result, 31) + this.zc_1 | 0;
  result = imul_0(result, 31) + hashCode_0(this.ad_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.bd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.cd_1) | 0;
  return result;
};
protoOf(PanelPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelPart))
    return false;
  if (!(this.qc_1 === other.qc_1))
    return false;
  if (!equals(this.rc_1, other.rc_1))
    return false;
  if (!equals(this.sc_1, other.sc_1))
    return false;
  if (!(this.tc_1 === other.tc_1))
    return false;
  if (!(this.uc_1 === other.uc_1))
    return false;
  if (!this.vc_1.equals(other.vc_1))
    return false;
  if (!this.wc_1.equals(other.wc_1))
    return false;
  if (!(this.xc_1 == other.xc_1))
    return false;
  if (!this.yc_1.equals(other.yc_1))
    return false;
  if (!(this.zc_1 === other.zc_1))
    return false;
  if (!equals(this.ad_1, other.ad_1))
    return false;
  if (!equals(this.bd_1, other.bd_1))
    return false;
  if (!equals(this.cd_1, other.cd_1))
    return false;
  return true;
};
function Companion_11() {
}
protoOf(Companion_11).oc = function (value) {
  return new Trim(value, value, value, value);
};
var Companion_instance_11;
function Companion_getInstance_11() {
  return Companion_instance_11;
}
function Trim(left, right, top, bottom) {
  left = left === VOID ? 0.0 : left;
  right = right === VOID ? 0.0 : right;
  top = top === VOID ? 0.0 : top;
  bottom = bottom === VOID ? 0.0 : bottom;
  this.ql_1 = left;
  this.rl_1 = right;
  this.sl_1 = top;
  this.tl_1 = bottom;
}
protoOf(Trim).toString = function () {
  return 'Trim(left=' + this.ql_1 + ', right=' + this.rl_1 + ', top=' + this.sl_1 + ', bottom=' + this.tl_1 + ')';
};
protoOf(Trim).hashCode = function () {
  var result = getNumberHashCode(this.ql_1);
  result = imul_0(result, 31) + getNumberHashCode(this.rl_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.sl_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.tl_1) | 0;
  return result;
};
protoOf(Trim).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Trim))
    return false;
  if (!equals(this.ql_1, other.ql_1))
    return false;
  if (!equals(this.rl_1, other.rl_1))
    return false;
  if (!equals(this.sl_1, other.sl_1))
    return false;
  if (!equals(this.tl_1, other.tl_1))
    return false;
  return true;
};
var Priority_LEAST_WASTE_instance;
var Priority_FEWEST_CUTS_instance;
var Priority_entriesInitialized;
function Priority_initEntries() {
  if (Priority_entriesInitialized)
    return Unit_instance;
  Priority_entriesInitialized = true;
  Priority_LEAST_WASTE_instance = new Priority('LEAST_WASTE', 0);
  Priority_FEWEST_CUTS_instance = new Priority('FEWEST_CUTS', 1);
}
function Priority(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var Effort_FAST_instance;
var Effort_NORMAL_instance;
var Effort_THOROUGH_instance;
var Effort_entriesInitialized;
function Effort_initEntries() {
  if (Effort_entriesInitialized)
    return Unit_instance;
  Effort_entriesInitialized = true;
  Effort_FAST_instance = new Effort('FAST', 0);
  Effort_NORMAL_instance = new Effort('NORMAL', 1);
  Effort_THOROUGH_instance = new Effort('THOROUGH', 2);
}
function Effort(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function PanelSettings(kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority) {
  kerf = kerf === VOID ? 3.2 : kerf;
  trim = trim === VOID ? new Trim() : trim;
  minOffcutLength = minOffcutLength === VOID ? 200.0 : minOffcutLength;
  minOffcutWidth = minOffcutWidth === VOID ? 100.0 : minOffcutWidth;
  effort = effort === VOID ? Effort_NORMAL_getInstance() : effort;
  seed = seed === VOID ? new Long(1, 0) : seed;
  firstCut = firstCut === VOID ? null : firstCut;
  priority = priority === VOID ? Priority_LEAST_WASTE_getInstance() : priority;
  this.xk_1 = kerf;
  this.yk_1 = trim;
  this.zk_1 = minOffcutLength;
  this.al_1 = minOffcutWidth;
  this.bl_1 = effort;
  this.cl_1 = seed;
  this.dl_1 = firstCut;
  this.el_1 = priority;
  // Inline function 'kotlin.require' call
  if (!(this.xk_1 >= 0)) {
    var message = 'Testere pay\u0131 negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(PanelSettings).an = function (kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority) {
  return new PanelSettings(kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority);
};
protoOf(PanelSettings).bn = function (kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority, $super) {
  kerf = kerf === VOID ? this.xk_1 : kerf;
  trim = trim === VOID ? this.yk_1 : trim;
  minOffcutLength = minOffcutLength === VOID ? this.zk_1 : minOffcutLength;
  minOffcutWidth = minOffcutWidth === VOID ? this.al_1 : minOffcutWidth;
  effort = effort === VOID ? this.bl_1 : effort;
  seed = seed === VOID ? this.cl_1 : seed;
  firstCut = firstCut === VOID ? this.dl_1 : firstCut;
  priority = priority === VOID ? this.el_1 : priority;
  return $super === VOID ? this.an(kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority) : $super.an.call(this, kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority);
};
protoOf(PanelSettings).toString = function () {
  return 'PanelSettings(kerf=' + this.xk_1 + ', trim=' + this.yk_1.toString() + ', minOffcutLength=' + this.zk_1 + ', minOffcutWidth=' + this.al_1 + ', effort=' + this.bl_1.toString() + ', seed=' + this.cl_1.toString() + ', firstCut=' + toString_0(this.dl_1) + ', priority=' + this.el_1.toString() + ')';
};
protoOf(PanelSettings).hashCode = function () {
  var result = getNumberHashCode(this.xk_1);
  result = imul_0(result, 31) + this.yk_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.zk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.al_1) | 0;
  result = imul_0(result, 31) + this.bl_1.hashCode() | 0;
  result = imul_0(result, 31) + this.cl_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.dl_1 == null ? 0 : this.dl_1.hashCode()) | 0;
  result = imul_0(result, 31) + this.el_1.hashCode() | 0;
  return result;
};
protoOf(PanelSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelSettings))
    return false;
  if (!equals(this.xk_1, other.xk_1))
    return false;
  if (!this.yk_1.equals(other.yk_1))
    return false;
  if (!equals(this.zk_1, other.zk_1))
    return false;
  if (!equals(this.al_1, other.al_1))
    return false;
  if (!this.bl_1.equals(other.bl_1))
    return false;
  if (!equalsLong(this.cl_1, other.cl_1))
    return false;
  if (!equals(this.dl_1, other.dl_1))
    return false;
  if (!this.el_1.equals(other.el_1))
    return false;
  return true;
};
function Placement(partId, label, x, y, length, width, rotated, shape, pieces, outlines, shapeLength, shapeWidth) {
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  pieces = pieces === VOID ? 1 : pieces;
  outlines = outlines === VOID ? emptyList() : outlines;
  shapeLength = shapeLength === VOID ? rotated ? width : length : shapeLength;
  shapeWidth = shapeWidth === VOID ? rotated ? length : width : shapeWidth;
  this.de_1 = partId;
  this.ee_1 = label;
  this.fe_1 = x;
  this.ge_1 = y;
  this.he_1 = length;
  this.ie_1 = width;
  this.je_1 = rotated;
  this.ke_1 = shape;
  this.le_1 = pieces;
  this.me_1 = outlines;
  this.ne_1 = shapeLength;
  this.oe_1 = shapeWidth;
}
protoOf(Placement).toString = function () {
  return 'Placement(partId=' + this.de_1 + ', label=' + this.ee_1 + ', x=' + this.fe_1 + ', y=' + this.ge_1 + ', length=' + this.he_1 + ', width=' + this.ie_1 + ', rotated=' + this.je_1 + ', shape=' + this.ke_1.toString() + ', pieces=' + this.le_1 + ', outlines=' + toString_1(this.me_1) + ', shapeLength=' + this.ne_1 + ', shapeWidth=' + this.oe_1 + ')';
};
protoOf(Placement).hashCode = function () {
  var result = getStringHashCode(this.de_1);
  result = imul_0(result, 31) + getStringHashCode(this.ee_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fe_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ge_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.he_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ie_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.je_1) | 0;
  result = imul_0(result, 31) + this.ke_1.hashCode() | 0;
  result = imul_0(result, 31) + this.le_1 | 0;
  result = imul_0(result, 31) + hashCode_0(this.me_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ne_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.oe_1) | 0;
  return result;
};
protoOf(Placement).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Placement))
    return false;
  if (!(this.de_1 === other.de_1))
    return false;
  if (!(this.ee_1 === other.ee_1))
    return false;
  if (!equals(this.fe_1, other.fe_1))
    return false;
  if (!equals(this.ge_1, other.ge_1))
    return false;
  if (!equals(this.he_1, other.he_1))
    return false;
  if (!equals(this.ie_1, other.ie_1))
    return false;
  if (!(this.je_1 === other.je_1))
    return false;
  if (!this.ke_1.equals(other.ke_1))
    return false;
  if (!(this.le_1 === other.le_1))
    return false;
  if (!equals(this.me_1, other.me_1))
    return false;
  if (!equals(this.ne_1, other.ne_1))
    return false;
  if (!equals(this.oe_1, other.oe_1))
    return false;
  return true;
};
var CutDirection_ALONG_LENGTH_instance;
var CutDirection_ALONG_WIDTH_instance;
var CutDirection_entriesInitialized;
function CutDirection_initEntries() {
  if (CutDirection_entriesInitialized)
    return Unit_instance;
  CutDirection_entriesInitialized = true;
  CutDirection_ALONG_LENGTH_instance = new CutDirection('ALONG_LENGTH', 0);
  CutDirection_ALONG_WIDTH_instance = new CutDirection('ALONG_WIDTH', 1);
}
function CutDirection(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Cut(order, direction, position, from, to, stage, pieceStart, pieceEnd, strip) {
  stage = stage === VOID ? 1 : stage;
  pieceStart = pieceStart === VOID ? 0.0 : pieceStart;
  pieceEnd = pieceEnd === VOID ? 0.0 : pieceEnd;
  strip = strip === VOID ? 0.0 : strip;
  this.pe_1 = order;
  this.qe_1 = direction;
  this.re_1 = position;
  this.se_1 = from;
  this.te_1 = to;
  this.ue_1 = stage;
  this.ve_1 = pieceStart;
  this.we_1 = pieceEnd;
  this.xe_1 = strip;
}
protoOf(Cut).a = function () {
  return this.te_1 - this.se_1;
};
protoOf(Cut).toString = function () {
  return 'Cut(order=' + this.pe_1 + ', direction=' + this.qe_1.toString() + ', position=' + this.re_1 + ', from=' + this.se_1 + ', to=' + this.te_1 + ', stage=' + this.ue_1 + ', pieceStart=' + this.ve_1 + ', pieceEnd=' + this.we_1 + ', strip=' + this.xe_1 + ')';
};
protoOf(Cut).hashCode = function () {
  var result = this.pe_1;
  result = imul_0(result, 31) + this.qe_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.re_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.se_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.te_1) | 0;
  result = imul_0(result, 31) + this.ue_1 | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ve_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.we_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.xe_1) | 0;
  return result;
};
protoOf(Cut).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Cut))
    return false;
  if (!(this.pe_1 === other.pe_1))
    return false;
  if (!this.qe_1.equals(other.qe_1))
    return false;
  if (!equals(this.re_1, other.re_1))
    return false;
  if (!equals(this.se_1, other.se_1))
    return false;
  if (!equals(this.te_1, other.te_1))
    return false;
  if (!(this.ue_1 === other.ue_1))
    return false;
  if (!equals(this.ve_1, other.ve_1))
    return false;
  if (!equals(this.we_1, other.we_1))
    return false;
  if (!equals(this.xe_1, other.xe_1))
    return false;
  return true;
};
function Offcut(x, y, length, width) {
  this.ld_1 = x;
  this.md_1 = y;
  this.nd_1 = length;
  this.od_1 = width;
}
protoOf(Offcut).pd = function () {
  return this.nd_1 * this.od_1;
};
protoOf(Offcut).toString = function () {
  return 'Offcut(x=' + this.ld_1 + ', y=' + this.md_1 + ', length=' + this.nd_1 + ', width=' + this.od_1 + ')';
};
protoOf(Offcut).hashCode = function () {
  var result = getNumberHashCode(this.ld_1);
  result = imul_0(result, 31) + getNumberHashCode(this.md_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.nd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.od_1) | 0;
  return result;
};
protoOf(Offcut).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Offcut))
    return false;
  if (!equals(this.ld_1, other.ld_1))
    return false;
  if (!equals(this.md_1, other.md_1))
    return false;
  if (!equals(this.nd_1, other.nd_1))
    return false;
  if (!equals(this.od_1, other.od_1))
    return false;
  return true;
};
function SheetLayout(stock, placements, cuts, offcuts) {
  this.qd_1 = stock;
  this.rd_1 = placements;
  this.sd_1 = cuts;
  this.td_1 = offcuts;
}
protoOf(SheetLayout).pd = function () {
  return this.qd_1.wd_1 * this.qd_1.xd_1;
};
protoOf(SheetLayout).jd = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.rd_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + get_area(element);
  }
  return sum;
};
protoOf(SheetLayout).hd = function () {
  return this.jd() / this.pd();
};
protoOf(SheetLayout).cn = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.sd_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.a();
  }
  return sum;
};
protoOf(SheetLayout).toString = function () {
  return 'SheetLayout(stock=' + this.qd_1.toString() + ', placements=' + toString_1(this.rd_1) + ', cuts=' + toString_1(this.sd_1) + ', offcuts=' + toString_1(this.td_1) + ')';
};
protoOf(SheetLayout).hashCode = function () {
  var result = this.qd_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.rd_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.sd_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.td_1) | 0;
  return result;
};
protoOf(SheetLayout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof SheetLayout))
    return false;
  if (!this.qd_1.equals(other.qd_1))
    return false;
  if (!equals(this.rd_1, other.rd_1))
    return false;
  if (!equals(this.sd_1, other.sd_1))
    return false;
  if (!equals(this.td_1, other.td_1))
    return false;
  return true;
};
var UnplacedReason_TOO_LARGE_instance;
var UnplacedReason_NO_STOCK_LEFT_instance;
var UnplacedReason_NO_MATCHING_STOCK_instance;
var UnplacedReason_entriesInitialized;
function UnplacedReason_initEntries() {
  if (UnplacedReason_entriesInitialized)
    return Unit_instance;
  UnplacedReason_entriesInitialized = true;
  UnplacedReason_TOO_LARGE_instance = new UnplacedReason('TOO_LARGE', 0);
  UnplacedReason_NO_STOCK_LEFT_instance = new UnplacedReason('NO_STOCK_LEFT', 1);
  UnplacedReason_NO_MATCHING_STOCK_instance = new UnplacedReason('NO_MATCHING_STOCK', 2);
}
function UnplacedReason(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function UnplacedPart(partId, label, count, reason) {
  this.ye_1 = partId;
  this.ze_1 = label;
  this.af_1 = count;
  this.bf_1 = reason;
}
protoOf(UnplacedPart).toString = function () {
  return 'UnplacedPart(partId=' + this.ye_1 + ', label=' + this.ze_1 + ', count=' + this.af_1 + ', reason=' + this.bf_1.toString() + ')';
};
protoOf(UnplacedPart).hashCode = function () {
  var result = getStringHashCode(this.ye_1);
  result = imul_0(result, 31) + getStringHashCode(this.ze_1) | 0;
  result = imul_0(result, 31) + this.af_1 | 0;
  result = imul_0(result, 31) + this.bf_1.hashCode() | 0;
  return result;
};
protoOf(UnplacedPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof UnplacedPart))
    return false;
  if (!(this.ye_1 === other.ye_1))
    return false;
  if (!(this.ze_1 === other.ze_1))
    return false;
  if (!(this.af_1 === other.af_1))
    return false;
  if (!this.bf_1.equals(other.bf_1))
    return false;
  return true;
};
function PanelResult(sheets, unplaced, edgeBandingLength) {
  this.dd_1 = sheets;
  this.ed_1 = unplaced;
  this.fd_1 = edgeBandingLength;
}
protoOf(PanelResult).gd = function () {
  return this.dd_1.h();
};
protoOf(PanelResult).id = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.dd_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.pd();
  }
  return sum;
};
protoOf(PanelResult).jd = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.dd_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.jd();
  }
  return sum;
};
protoOf(PanelResult).hd = function () {
  return this.id() > 0 ? this.jd() / this.id() : 0.0;
};
protoOf(PanelResult).ud = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.dd_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.cn();
  }
  return sum;
};
protoOf(PanelResult).kd = function () {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = this.dd_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var list = element.td_1;
    addAll(destination, list);
  }
  return destination;
};
protoOf(PanelResult).toString = function () {
  return 'PanelResult(sheets=' + toString_1(this.dd_1) + ', unplaced=' + toString_1(this.ed_1) + ', edgeBandingLength=' + this.fd_1 + ')';
};
protoOf(PanelResult).hashCode = function () {
  var result = hashCode_0(this.dd_1);
  result = imul_0(result, 31) + hashCode_0(this.ed_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fd_1) | 0;
  return result;
};
protoOf(PanelResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelResult))
    return false;
  if (!equals(this.dd_1, other.dd_1))
    return false;
  if (!equals(this.ed_1, other.ed_1))
    return false;
  if (!equals(this.fd_1, other.fd_1))
    return false;
  return true;
};
function EdgeBanding() {
}
protoOf(EdgeBanding).dn = function (parts, allowancePerEdge) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = parts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.tc_1 * (Shapes_instance.en(element.yc_1, element.rc_1, element.sc_1, element.wc_1) + Shapes_instance.fn(element.yc_1, element.wc_1) * allowancePerEdge);
  }
  return sum;
};
protoOf(EdgeBanding).gn = function (parts, allowancePerEdge, $super) {
  allowancePerEdge = allowancePerEdge === VOID ? 0.0 : allowancePerEdge;
  return $super === VOID ? this.dn(parts, allowancePerEdge) : $super.dn.call(this, parts, allowancePerEdge);
};
var EdgeBanding_instance;
function EdgeBanding_getInstance() {
  return EdgeBanding_instance;
}
function Grain_NONE_getInstance() {
  Grain_initEntries();
  return Grain_NONE_instance;
}
function Grain_ALONG_LENGTH_getInstance() {
  Grain_initEntries();
  return Grain_ALONG_LENGTH_instance;
}
function Priority_LEAST_WASTE_getInstance() {
  Priority_initEntries();
  return Priority_LEAST_WASTE_instance;
}
function Priority_FEWEST_CUTS_getInstance() {
  Priority_initEntries();
  return Priority_FEWEST_CUTS_instance;
}
function Effort_NORMAL_getInstance() {
  Effort_initEntries();
  return Effort_NORMAL_instance;
}
function Effort_THOROUGH_getInstance() {
  Effort_initEntries();
  return Effort_THOROUGH_instance;
}
function CutDirection_ALONG_LENGTH_getInstance() {
  CutDirection_initEntries();
  return CutDirection_ALONG_LENGTH_instance;
}
function CutDirection_ALONG_WIDTH_getInstance() {
  CutDirection_initEntries();
  return CutDirection_ALONG_WIDTH_instance;
}
function UnplacedReason_TOO_LARGE_getInstance() {
  UnplacedReason_initEntries();
  return UnplacedReason_TOO_LARGE_instance;
}
function UnplacedReason_NO_STOCK_LEFT_getInstance() {
  UnplacedReason_initEntries();
  return UnplacedReason_NO_STOCK_LEFT_instance;
}
function UnplacedReason_NO_MATCHING_STOCK_getInstance() {
  UnplacedReason_initEntries();
  return UnplacedReason_NO_MATCHING_STOCK_instance;
}
function optimizeGroup_0($this, stocks, parts, settings, shouldStop) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = stocks.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (element.yd_1 == null || element.yd_1 > 0) {
      destination.l(element);
    }
  }
  var usableStocks = destination;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(usableStocks, 10));
  var _iterator__ex2g4s_0 = usableStocks.e();
  while (_iterator__ex2g4s_0.f()) {
    var item = _iterator__ex2g4s_0.g();
    var tmp$ret$5 = new GuillotineSheet(item, settings);
    destination_0.l(tmp$ret$5);
  }
  var probes = destination_0;
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = parts.e();
  while (_iterator__ex2g4s_1.f()) {
    var element_0 = _iterator__ex2g4s_1.g();
    var tmp = Shapes_instance;
    var list = tmp.hn(element_0, settings.xk_1, PanelOptimizer$optimizeGroup$lambda(probes));
    addAll(destination_1, list);
  }
  var blanks = destination_1;
  var fitting = ArrayList_init_$Create$();
  var tooLarge = ArrayList_init_$Create$();
  var _iterator__ex2g4s_2 = blanks.e();
  while (_iterator__ex2g4s_2.f()) {
    var part = _iterator__ex2g4s_2.g();
    var tmp$ret$9;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(probes, Collection)) {
        tmp_0 = probes.m();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$9 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_3 = probes.e();
      while (_iterator__ex2g4s_3.f()) {
        var element_1 = _iterator__ex2g4s_3.g();
        if (element_1.wl(part)) {
          tmp$ret$9 = true;
          break $l$block_0;
        }
      }
      tmp$ret$9 = false;
    }
    var fits = tmp$ret$9;
    // Inline function 'kotlin.repeat' call
    var times = part.tc_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (fits) {
          // Inline function 'kotlin.collections.plusAssign' call
          fitting.l(part);
        } else {
          // Inline function 'kotlin.collections.plusAssign' call
          tooLarge.l(part);
        }
      }
       while (inductionVariable < times);
  }
  var plan_0 = plan(settings.bl_1);
  var best = {_v: null};
  var judge = new Search(usableStocks, settings);
  var tmp_1;
  if (settings.dl_1 == null) {
    tmp_1 = listOf_0([null, CutDirection_ALONG_LENGTH_getInstance(), CutDirection_ALONG_WIDTH_getInstance()]);
  } else {
    tmp_1 = listOf(settings.dl_1);
  }
  var variants = tmp_1;
  if (fitting.m()) {
    optimizeGroup$consider(best, judge, new Solution(emptyList(), emptyList()));
  } else {
    var _iterator__ex2g4s_4 = variants.e();
    search: while (_iterator__ex2g4s_4.f()) {
      var variant = _iterator__ex2g4s_4.g();
      var search = new Search(usableStocks, settings.bn(VOID, VOID, VOID, VOID, VOID, VOID, variant));
      var _iterator__ex2g4s_5 = plan_0.in_1.e();
      while (_iterator__ex2g4s_5.f()) {
        var order = _iterator__ex2g4s_5.g();
        var sorted = sortParts(fitting, order);
        var _iterator__ex2g4s_6 = plan_0.jn_1.e();
        while (_iterator__ex2g4s_6.f()) {
          var choice = _iterator__ex2g4s_6.g();
          var _iterator__ex2g4s_7 = plan_0.kn_1.e();
          while (_iterator__ex2g4s_7.f()) {
            var split = _iterator__ex2g4s_7.g();
            optimizeGroup$consider(best, judge, search.rn(sorted, choice, split));
            if (shouldStop())
              break search;
          }
        }
      }
      if (plan_0.ln_1) {
        var tmp0_safe_receiver = search.sn(fitting, plan_0, shouldStop);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          optimizeGroup$consider(best, judge, tmp0_safe_receiver);
        }
      }
      var random_0 = Random_0(settings.cl_1);
      var inductionVariable_0 = 0;
      var last = plan_0.mn_1;
      if (inductionVariable_0 < last)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (shouldStop())
            break search;
          var perturbed = perturb($this, sortParts(fitting, random(plan_0.in_1, random_0)), random_0);
          optimizeGroup$consider(best, judge, search.rn(perturbed, random(plan_0.jn_1, random_0), random(plan_0.kn_1, random_0)));
        }
         while (inductionVariable_0 < last);
    }
  }
  var solution = ensureNotNull(best._v);
  var unplaced = plus(group($this, tooLarge, UnplacedReason_TOO_LARGE_getInstance()), group($this, solution.un_1, UnplacedReason_NO_STOCK_LEFT_getInstance()));
  return new PanelResult(solution.tn_1, unplaced, EdgeBanding_instance.gn(parts));
}
function group($this, parts, reason) {
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s = parts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var key = element.qc_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.k2(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var list = tmp;
    list.l(element);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(destination.h());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_0 = destination.d1().e();
  while (_iterator__ex2g4s_0.f()) {
    var item = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.component1' call
    var id = item.w();
    // Inline function 'kotlin.collections.component2' call
    var list_0 = item.x();
    var tmp_0 = first(list_0).uc_1;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s_1 = list_0.e();
    while (_iterator__ex2g4s_1.f()) {
      var element_0 = _iterator__ex2g4s_1.g();
      var tmp_1 = sum;
      sum = tmp_1 + element_0.zc_1 | 0;
    }
    var tmp$ret$11 = sum;
    var tmp$ret$8 = new UnplacedPart(id, tmp_0, tmp$ret$11, reason);
    destination_0.l(tmp$ret$8);
  }
  return destination_0;
}
function perturb($this, list, random) {
  if (list.h() < 2)
    return list;
  var out = toMutableList(list);
  // Inline function 'kotlin.math.max' call
  var b = out.h() / 4 | 0;
  // Inline function 'kotlin.repeat' call
  var times = Math.max(1, b);
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var i = random.p(out.h());
      var tmp0 = out.h() - 1 | 0;
      // Inline function 'kotlin.math.min' call
      var b_0 = (i + 1 | 0) + random.p(3) | 0;
      var j = Math.min(tmp0, b_0);
      var tmp = out.n(i);
      out.s1(i, out.n(j));
      out.s1(j, tmp);
    }
     while (inductionVariable < times);
  return out;
}
function sam$kotlin_Comparator$0_8(function_0) {
  this.yn_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_8).z6 = function (a, b) {
  return this.yn_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).o1 = function () {
  return this.yn_1;
};
protoOf(sam$kotlin_Comparator$0_8).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_8).hashCode = function () {
  return hashCode_0(this.o1());
};
function PanelOptimizer$optimize$lambda() {
  return false;
}
function PanelOptimizer$optimize$lambda_0(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.w() == null;
  var tmp$ret$2 = b.w() == null;
  return compareValues(tmp, tmp$ret$2);
}
function PanelOptimizer$optimizeGroup$lambda($probes) {
  return function (b) {
    var tmp0 = $probes;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.m();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.e();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.g();
        if (element.wl(b)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
}
function optimizeGroup$consider(best, judge, candidate) {
  var current = best._v;
  if (current == null || judge.zn(candidate, current) < 0) {
    best._v = candidate;
  }
}
function PanelOptimizer() {
}
protoOf(PanelOptimizer).ao = function (stocks, parts, settings, shouldStop) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(parts, Collection)) {
      tmp = parts.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = parts.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (!(element.xc_1 == null)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  if (tmp$ret$0)
    return optimizeGroup_0(this, stocks, parts, settings, shouldStop);
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = stocks.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    this_0.k2(element_0.vd_1, element_0.yd_1);
  }
  var left = this_0;
  var sheets = ArrayList_init_$Create$();
  var unplaced = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_1 = parts.e();
  while (_iterator__ex2g4s_1.f()) {
    var element_1 = _iterator__ex2g4s_1.g();
    var key = element_1.xc_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp_0;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.k2(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    var list = tmp_0;
    list.l(element_1);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  var this_1 = destination.d1();
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = PanelOptimizer$optimize$lambda_0;
  var tmp$ret$12 = new sam$kotlin_Comparator$0_8(tmp_1);
  var groups = sortedWith(this_1, tmp$ret$12);
  var _iterator__ex2g4s_2 = groups.e();
  $l$loop: while (_iterator__ex2g4s_2.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_2.g();
    // Inline function 'kotlin.collections.component1' call
    var material = _destruct__k2r9zo.w();
    // Inline function 'kotlin.collections.component2' call
    var group_0 = _destruct__k2r9zo.x();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = stocks.e();
    while (_iterator__ex2g4s_3.f()) {
      var element_2 = _iterator__ex2g4s_3.g();
      if (material == null || element_2.ce_1 === material) {
        destination_0.l(element_2);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_4 = destination_0.e();
    while (_iterator__ex2g4s_4.f()) {
      var item = _iterator__ex2g4s_4.g();
      var tmp$ret$20 = item.xm(VOID, VOID, VOID, left.a1(item.vd_1));
      destination_1.l(tmp$ret$20);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_1.e();
    while (_iterator__ex2g4s_5.f()) {
      var element_3 = _iterator__ex2g4s_5.g();
      if (element_3.yd_1 == null || element_3.yd_1 > 0) {
        destination_2.l(element_3);
      }
    }
    var candidates = destination_2;
    if (candidates.m()) {
      var tmp_2;
      var tmp$ret$24;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(stocks, Collection)) {
          tmp_3 = stocks.m();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$24 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_6 = stocks.e();
        while (_iterator__ex2g4s_6.f()) {
          var element_4 = _iterator__ex2g4s_6.g();
          if (material == null || element_4.ce_1 === material) {
            tmp$ret$24 = true;
            break $l$block_2;
          }
        }
        tmp$ret$24 = false;
      }
      if (tmp$ret$24) {
        tmp_2 = UnplacedReason_NO_STOCK_LEFT_getInstance();
      } else {
        tmp_2 = UnplacedReason_NO_MATCHING_STOCK_getInstance();
      }
      var reason = tmp_2;
      // Inline function 'kotlin.collections.flatMap' call
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination_3 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_7 = group_0.e();
      while (_iterator__ex2g4s_7.f()) {
        var element_5 = _iterator__ex2g4s_7.g();
        // Inline function 'kotlin.collections.List' call
        // Inline function 'kotlin.collections.MutableList' call
        var size = element_5.tc_1;
        var list_0 = ArrayList_init_$Create$_0(size);
        // Inline function 'kotlin.repeat' call
        var inductionVariable = 0;
        if (inductionVariable < size)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            list_0.l(element_5);
          }
           while (inductionVariable < size);
        var list_1 = list_0;
        addAll(destination_3, list_1);
      }
      // Inline function 'kotlin.collections.plusAssign' call
      var elements = group(this, destination_3, reason);
      addAll(unplaced, elements);
      continue $l$loop;
    }
    var result = optimizeGroup_0(this, candidates, group_0, settings, shouldStop);
    var _iterator__ex2g4s_8 = result.dd_1.e();
    while (_iterator__ex2g4s_8.f()) {
      var sheet = _iterator__ex2g4s_8.g();
      var tmp0_safe_receiver = left.a1(sheet.qd_1.vd_1);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp2 = sheet.qd_1.vd_1;
        // Inline function 'kotlin.collections.set' call
        var value_0 = tmp0_safe_receiver - 1 | 0;
        left.k2(tmp2, value_0);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_0 = result.dd_1;
    addAll(sheets, elements_0);
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_1 = result.ed_1;
    addAll(unplaced, elements_1);
  }
  return new PanelResult(sheets, unplaced, EdgeBanding_instance.gn(parts));
};
protoOf(PanelOptimizer).pc = function (stocks, parts, settings, shouldStop, $super) {
  settings = settings === VOID ? new PanelSettings() : settings;
  var tmp;
  if (shouldStop === VOID) {
    tmp = PanelOptimizer$optimize$lambda;
  } else {
    tmp = shouldStop;
  }
  shouldStop = tmp;
  return $super === VOID ? this.ao(stocks, parts, settings, shouldStop) : $super.ao.call(this, stocks, parts, settings, shouldStop);
};
var PanelOptimizer_instance;
function PanelOptimizer_getInstance() {
  return PanelOptimizer_instance;
}
var Order_AREA_instance;
var Order_LONG_SIDE_instance;
var Order_SHORT_SIDE_instance;
var Order_PERIMETER_instance;
var Order_LENGTH_instance;
function values_1() {
  return [Order_AREA_getInstance(), Order_LONG_SIDE_getInstance(), Order_SHORT_SIDE_getInstance(), Order_PERIMETER_getInstance(), Order_LENGTH_getInstance()];
}
function get_entries_1() {
  if ($ENTRIES_1 == null)
    $ENTRIES_1 = enumEntries(values_1());
  return $ENTRIES_1;
}
var Order_entriesInitialized;
function Order_initEntries() {
  if (Order_entriesInitialized)
    return Unit_instance;
  Order_entriesInitialized = true;
  Order_AREA_instance = new Order('AREA', 0);
  Order_LONG_SIDE_instance = new Order('LONG_SIDE', 1);
  Order_SHORT_SIDE_instance = new Order('SHORT_SIDE', 2);
  Order_PERIMETER_instance = new Order('PERIMETER', 3);
  Order_LENGTH_instance = new Order('LENGTH', 4);
}
var $ENTRIES_1;
function Order(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function sortParts(parts, order) {
  var tmp;
  switch (order.f1_1) {
    case 0:
      tmp = sortParts$lambda;
      break;
    case 1:
      tmp = sortParts$lambda_0;
      break;
    case 2:
      tmp = sortParts$lambda_1;
      break;
    case 3:
      tmp = sortParts$lambda_2;
      break;
    case 4:
      tmp = sortParts$lambda_3;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  var key = tmp;
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_0 = sortParts$lambda_4(key);
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_10(tmp_0);
  var tmp_1 = sortParts$lambda_5(this_0);
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_1 = new sam$kotlin_Comparator$0_10(tmp_1);
  var tmp_2 = sortParts$lambda_6(this_1);
  // Inline function 'kotlin.comparisons.thenBy' call
  var this_2 = new sam$kotlin_Comparator$0_10(tmp_2);
  var tmp_3 = sortParts$lambda_7(this_2);
  var tmp$ret$3 = new sam$kotlin_Comparator$0_10(tmp_3);
  return sortedWith(parts, tmp$ret$3);
}
function SearchPlan(orders, choices, splits, perSheet, randomRestarts) {
  this.in_1 = orders;
  this.jn_1 = choices;
  this.kn_1 = splits;
  this.ln_1 = perSheet;
  this.mn_1 = randomRestarts;
}
function plan(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.f1_1) {
    case 0:
      tmp = new SearchPlan(listOf_0([Order_AREA_getInstance(), Order_LONG_SIDE_getInstance()]), listOf_0([FreeChoice_BEST_AREA_getInstance(), FreeChoice_BEST_SHORT_SIDE_getInstance()]), listOf_0([SplitRule_SHORTER_LEFTOVER_AXIS_getInstance(), SplitRule_MIN_AREA_getInstance()]), false, 0);
      break;
    case 1:
      tmp = new SearchPlan(get_entries_1(), get_entries(), get_entries_0(), true, 40);
      break;
    case 2:
      tmp = new SearchPlan(get_entries_1(), get_entries(), get_entries_0(), true, 300);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function Solution(sheets, outOfStock) {
  this.tn_1 = sheets;
  this.un_1 = outOfStock;
  var tmp = this;
  var tmp0 = this.tn_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = tmp0.e();
    if (!iterator.f()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var tmp0_0 = iterator.g().td_1;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxOfOrNull' call
      var iterator_0 = tmp0_0.e();
      if (!iterator_0.f()) {
        tmp$ret$2 = null;
        break $l$block_0;
      }
      var maxValue = iterator_0.g().pd();
      while (iterator_0.f()) {
        var v = iterator_0.g().pd();
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = maxValue;
        maxValue = Math.max(a, v);
      }
      tmp$ret$2 = maxValue;
    }
    var tmp0_elvis_lhs = tmp$ret$2;
    var maxValue_0 = tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
    while (iterator.f()) {
      var tmp0_1 = iterator.g().td_1;
      var tmp$ret$7;
      $l$block_1: {
        // Inline function 'kotlin.collections.maxOfOrNull' call
        var iterator_1 = tmp0_1.e();
        if (!iterator_1.f()) {
          tmp$ret$7 = null;
          break $l$block_1;
        }
        var maxValue_1 = iterator_1.g().pd();
        while (iterator_1.f()) {
          var v_0 = iterator_1.g().pd();
          // Inline function 'kotlin.comparisons.maxOf' call
          var a_0 = maxValue_1;
          maxValue_1 = Math.max(a_0, v_0);
        }
        tmp$ret$7 = maxValue_1;
      }
      var tmp0_elvis_lhs_0 = tmp$ret$7;
      var v_1 = tmp0_elvis_lhs_0 == null ? 0.0 : tmp0_elvis_lhs_0;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_1 = maxValue_0;
      maxValue_0 = Math.max(a_1, v_1);
    }
    tmp$ret$0 = maxValue_0;
  }
  var tmp0_elvis_lhs_1 = tmp$ret$0;
  tmp.vn_1 = tmp0_elvis_lhs_1 == null ? 0.0 : tmp0_elvis_lhs_1;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.tn_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp_1 = sum;
    sum = tmp_1 + element.cn();
  }
  tmp_0.wn_1 = sum;
  var tmp_2 = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var _iterator__ex2g4s_0 = this.tn_1.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    var tmp_3 = sum_0;
    sum_0 = tmp_3 + element_0.sd_1.h() | 0;
  }
  tmp_2.xn_1 = sum_0;
}
function material($this, solution) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = solution.tn_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + ($this.qn_1 ? element.qd_1.zd_1 : element.qd_1.be_1 ? 0.0 : element.pd());
  }
  return sum;
}
function better($this, a, b) {
  if (!(a.gk_1.be_1 === b.gk_1.be_1))
    return a.gk_1.be_1;
  var ea = a.rk_1 / (a.gk_1.wd_1 * a.gk_1.xd_1);
  var eb = b.rk_1 / (b.gk_1.wd_1 * b.gk_1.xd_1);
  if (ea > eb + 1.0E-6)
    return true;
  if (ea < eb - 1.0E-6)
    return false;
  return a.rk_1 > b.rk_1 + 1.0E-6;
}
function initialCounts($this) {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = $this.nn_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    this_0.k2(element.vd_1, element.yd_1);
  }
  return this_0;
}
function available($this, counts, stock) {
  var left = counts.a1(stock.vd_1);
  return left == null || left > 0;
}
function consume($this, counts, stock) {
  var tmp0_elvis_lhs = counts.a1(stock.vd_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var left = tmp;
  var tmp2 = stock.vd_1;
  // Inline function 'kotlin.collections.set' call
  var value = left - 1 | 0;
  counts.k2(tmp2, value);
}
function sam$kotlin_Comparator$0_9(function_0) {
  this.bo_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_9).z6 = function (a, b) {
  return this.bo_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_9).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_9).o1 = function () {
  return this.bo_1;
};
protoOf(sam$kotlin_Comparator$0_9).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_9).hashCode = function () {
  return hashCode_0(this.o1());
};
function Search$stockOrder$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.be_1;
  var tmp$ret$2 = a.be_1;
  return compareValues(tmp, tmp$ret$2);
}
function Search$stockOrder$lambda_0($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp_0 = b.wd_1 * b.xd_1;
      var tmp$ret$2 = a.wd_1 * a.xd_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Search$stockOrder$lambda_1($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp_0 = a.vd_1;
      var tmp$ret$2 = b.vd_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Search(stocks, settings) {
  this.nn_1 = stocks;
  this.on_1 = settings;
  var tmp = this;
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_0 = Search$stockOrder$lambda;
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_9(tmp_0);
  var tmp_1 = Search$stockOrder$lambda_0(this_0);
  // Inline function 'kotlin.comparisons.thenBy' call
  var this_1 = new sam$kotlin_Comparator$0_9(tmp_1);
  var tmp_2 = Search$stockOrder$lambda_1(this_1);
  var tmp$ret$2 = new sam$kotlin_Comparator$0_9(tmp_2);
  tmp.pn_1 = sortedWith(this.nn_1, tmp$ret$2);
  var tmp_3 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.nn_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.be_1) {
      destination.l(element);
    }
  }
  // Inline function 'kotlin.let' call
  var tmp_4;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!destination.m()) {
    var tmp$ret$9;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_5;
      if (isInterface(destination, Collection)) {
        tmp_5 = destination.m();
      } else {
        tmp_5 = false;
      }
      if (tmp_5) {
        tmp$ret$9 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = destination.e();
      while (_iterator__ex2g4s_0.f()) {
        var element_0 = _iterator__ex2g4s_0.g();
        if (!(element_0.zd_1 > 0)) {
          tmp$ret$9 = false;
          break $l$block_0;
        }
      }
      tmp$ret$9 = true;
    }
    tmp_4 = tmp$ret$9;
  } else {
    tmp_4 = false;
  }
  tmp_3.qn_1 = tmp_4;
}
protoOf(Search).zn = function (a, b) {
  if (!(a.un_1.h() === b.un_1.h()))
    return compareTo(a.un_1.h(), b.un_1.h());
  var ma = material(this, a);
  var mb = material(this, b);
  if (ma < mb - 1.0E-6)
    return -1;
  if (ma > mb + 1.0E-6)
    return 1;
  if (this.on_1.el_1.equals(Priority_FEWEST_CUTS_getInstance()) && !(a.xn_1 === b.xn_1))
    return compareTo(a.xn_1, b.xn_1);
  if (a.vn_1 > b.vn_1 + 1.0E-6)
    return -1;
  if (a.vn_1 < b.vn_1 - 1.0E-6)
    return 1;
  return compareTo(a.wn_1, b.wn_1);
};
protoOf(Search).rn = function (ordered, choice, split) {
  var remaining = ordered;
  var counts = initialCounts(this);
  var sheets = ArrayList_init_$Create$();
  $l$loop_2: while (true) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!!remaining.m()) {
      break $l$loop_2;
    }
    var bestSheet = null;
    var bestMask = null;
    var _iterator__ex2g4s = this.pn_1.e();
    $l$loop_1: while (_iterator__ex2g4s.f()) {
      var stock = _iterator__ex2g4s.g();
      if (!available(this, counts, stock))
        continue $l$loop_1;
      var sheet = new GuillotineSheet(stock, this.on_1);
      var mask = booleanArray(remaining.h());
      var inductionVariable = 0;
      var last = remaining.h() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (sheet.xl(remaining.n(i), choice, split)) {
            mask[i] = true;
          }
        }
         while (inductionVariable <= last);
      if (sheet.ul() === 0)
        continue $l$loop_1;
      if (bestSheet == null || better(this, sheet, bestSheet)) {
        bestSheet = sheet;
        bestMask = mask;
      }
    }
    if (bestSheet == null)
      break $l$loop_2;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = bestSheet.zl();
    sheets.l(element);
    consume(this, counts, bestSheet.gk_1);
    var mask_0 = ensureNotNull(bestMask);
    // Inline function 'kotlin.collections.filterIndexed' call
    var tmp0 = remaining;
    // Inline function 'kotlin.collections.filterIndexedTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = tmp0.e();
    while (_iterator__ex2g4s_0.f()) {
      var item = _iterator__ex2g4s_0.g();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (!mask_0[checkIndexOverflow(_unary__edvuaz)]) {
        destination.l(item);
      }
    }
    remaining = destination;
  }
  return new Solution(sheets, remaining);
};
protoOf(Search).sn = function (parts, plan, shouldStop) {
  var remaining = parts;
  var counts = initialCounts(this);
  var sheets = ArrayList_init_$Create$();
  $l$loop_2: while (true) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!!remaining.m()) {
      break $l$loop_2;
    }
    if (shouldStop())
      return null;
    var bestSheet = null;
    var bestMask = null;
    var bestOrder = null;
    var _iterator__ex2g4s = this.pn_1.e();
    $l$loop_0: while (_iterator__ex2g4s.f()) {
      var stock = _iterator__ex2g4s.g();
      if (!available(this, counts, stock))
        continue $l$loop_0;
      var _iterator__ex2g4s_0 = plan.in_1.e();
      while (_iterator__ex2g4s_0.f()) {
        var order = _iterator__ex2g4s_0.g();
        var sorted = sortParts(remaining, order);
        var _iterator__ex2g4s_1 = plan.jn_1.e();
        while (_iterator__ex2g4s_1.f()) {
          var choice = _iterator__ex2g4s_1.g();
          var _iterator__ex2g4s_2 = plan.kn_1.e();
          $l$loop_1: while (_iterator__ex2g4s_2.f()) {
            var split = _iterator__ex2g4s_2.g();
            var sheet = new GuillotineSheet(stock, this.on_1);
            var mask = booleanArray(sorted.h());
            var inductionVariable = 0;
            var last = sorted.h() - 1 | 0;
            if (inductionVariable <= last)
              do {
                var i = inductionVariable;
                inductionVariable = inductionVariable + 1 | 0;
                if (sheet.xl(sorted.n(i), choice, split)) {
                  mask[i] = true;
                }
              }
               while (inductionVariable <= last);
            if (sheet.ul() === 0)
              continue $l$loop_1;
            if (bestSheet == null || better(this, sheet, bestSheet)) {
              bestSheet = sheet;
              bestMask = mask;
              bestOrder = sorted;
            }
          }
        }
      }
    }
    if (bestSheet == null)
      break $l$loop_2;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = bestSheet.zl();
    sheets.l(element);
    consume(this, counts, bestSheet.gk_1);
    var mask_0 = ensureNotNull(bestMask);
    // Inline function 'kotlin.collections.filterIndexed' call
    var tmp0 = ensureNotNull(bestOrder);
    // Inline function 'kotlin.collections.filterIndexedTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_3 = tmp0.e();
    while (_iterator__ex2g4s_3.f()) {
      var item = _iterator__ex2g4s_3.g();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (!mask_0[checkIndexOverflow(_unary__edvuaz)]) {
        destination.l(item);
      }
    }
    remaining = destination;
  }
  return new Solution(sheets, remaining);
};
function sam$kotlin_Comparator$0_10(function_0) {
  this.co_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_10).z6 = function (a, b) {
  return this.co_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_10).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_10).o1 = function () {
  return this.co_1;
};
protoOf(sam$kotlin_Comparator$0_10).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_10).hashCode = function () {
  return hashCode_0(this.o1());
};
function sortParts$lambda(p) {
  return p.rc_1 * p.sc_1;
}
function sortParts$lambda_0(p) {
  var tmp0 = p.rc_1;
  // Inline function 'kotlin.math.max' call
  var b = p.sc_1;
  return Math.max(tmp0, b);
}
function sortParts$lambda_1(p) {
  var tmp0 = p.rc_1;
  // Inline function 'kotlin.math.min' call
  var b = p.sc_1;
  return Math.min(tmp0, b);
}
function sortParts$lambda_2(p) {
  return p.rc_1 + p.sc_1;
}
function sortParts$lambda_3(p) {
  return p.rc_1;
}
function sortParts$lambda_4($selector) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    return compareValues($selector(b), $selector(a));
  };
}
function sortParts$lambda_5($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp_0 = b.rc_1 * b.sc_1;
      var tmp$ret$2 = a.rc_1 * a.sc_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function sortParts$lambda_6($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp0 = b.rc_1;
      // Inline function 'kotlin.math.max' call
      var b_0 = b.sc_1;
      var tmp_0 = Math.max(tmp0, b_0);
      var tmp0_0 = a.rc_1;
      // Inline function 'kotlin.math.max' call
      var b_1 = a.sc_1;
      var tmp$ret$3 = Math.max(tmp0_0, b_1);
      tmp = compareValues(tmp_0, tmp$ret$3);
    }
    return tmp;
  };
}
function sortParts$lambda_7($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp_0 = a.qc_1;
      var tmp$ret$2 = b.qc_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Order_AREA_getInstance() {
  Order_initEntries();
  return Order_AREA_instance;
}
function Order_LONG_SIDE_getInstance() {
  Order_initEntries();
  return Order_LONG_SIDE_instance;
}
function Order_SHORT_SIDE_getInstance() {
  Order_initEntries();
  return Order_SHORT_SIDE_instance;
}
function Order_PERIMETER_getInstance() {
  Order_initEntries();
  return Order_PERIMETER_instance;
}
function Order_LENGTH_getInstance() {
  Order_initEntries();
  return Order_LENGTH_instance;
}
var PartShape_RECTANGLE_instance;
var PartShape_RIGHT_TRIANGLE_instance;
var PartShape_ISOSCELES_TRIANGLE_instance;
var PartShape_CIRCLE_instance;
var PartShape_entriesInitialized;
function PartShape_initEntries() {
  if (PartShape_entriesInitialized)
    return Unit_instance;
  PartShape_entriesInitialized = true;
  PartShape_RECTANGLE_instance = new PartShape('RECTANGLE', 0);
  PartShape_RIGHT_TRIANGLE_instance = new PartShape('RIGHT_TRIANGLE', 1);
  PartShape_ISOSCELES_TRIANGLE_instance = new PartShape('ISOSCELES_TRIANGLE', 2);
  PartShape_CIRCLE_instance = new PartShape('CIRCLE', 3);
}
function PartShape(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function get_isTriangle(_this__u8e3s4) {
  return _this__u8e3s4.equals(PartShape_RIGHT_TRIANGLE_getInstance()) || _this__u8e3s4.equals(PartShape_ISOSCELES_TRIANGLE_getInstance());
}
function Point(x, y) {
  this.do_1 = x;
  this.eo_1 = y;
}
protoOf(Point).toString = function () {
  return 'Point(x=' + this.do_1 + ', y=' + this.eo_1 + ')';
};
protoOf(Point).hashCode = function () {
  var result = getNumberHashCode(this.do_1);
  result = imul_0(result, 31) + getNumberHashCode(this.eo_1) | 0;
  return result;
};
protoOf(Point).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Point))
    return false;
  if (!equals(this.do_1, other.do_1))
    return false;
  if (!equals(this.eo_1, other.eo_1))
    return false;
  return true;
};
function Blank(length, width, outlines) {
  this.fo_1 = length;
  this.go_1 = width;
  this.ho_1 = outlines;
}
protoOf(Blank).toString = function () {
  return 'Blank(length=' + this.fo_1 + ', width=' + this.go_1 + ', outlines=' + toString_1(this.ho_1) + ')';
};
protoOf(Blank).hashCode = function () {
  var result = getNumberHashCode(this.fo_1);
  result = imul_0(result, 31) + getNumberHashCode(this.go_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.ho_1) | 0;
  return result;
};
protoOf(Blank).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Blank))
    return false;
  if (!equals(this.fo_1, other.fo_1))
    return false;
  if (!equals(this.go_1, other.go_1))
    return false;
  if (!equals(this.ho_1, other.ho_1))
    return false;
  return true;
};
function Shapes$blank$lambda($minY) {
  return function (pts) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(pts, 10));
    var _iterator__ex2g4s = pts.e();
    while (_iterator__ex2g4s.f()) {
      var item = _iterator__ex2g4s.g();
      var tmp$ret$2 = new Point(item.do_1, item.eo_1 - $minY);
      destination.l(tmp$ret$2);
    }
    return destination;
  };
}
function blanks$of($part, $kerf, pieces, quantity) {
  var blank = Shapes_instance.io($part.yc_1, $part.rc_1, $part.sc_1, pieces, $kerf);
  return $part.zm(VOID, blank.fo_1, blank.go_1, quantity, VOID, VOID, VOID, VOID, VOID, pieces, blank.ho_1, $part.rc_1, $part.sc_1);
}
function Shapes() {
}
protoOf(Shapes).jo = function (shape, base) {
  return shape.equals(PartShape_ISOSCELES_TRIANGLE_getInstance()) ? base / 2 : 0.0;
};
protoOf(Shapes).ko = function (shape, base, height) {
  var p = this.jo(shape, base);
  // Inline function 'kotlin.math.hypot' call
  var tmp = hypot(p, height);
  // Inline function 'kotlin.math.hypot' call
  var x = base - p;
  var tmp$ret$1 = hypot(x, height);
  return listOf_0([base, tmp, tmp$ret$1]);
};
protoOf(Shapes).en = function (shape, length, width, edges) {
  var tmp;
  switch (shape.f1_1) {
    case 0:
      tmp = edges.tm() * length + edges.um() * width;
      break;
    case 3:
      tmp = edges.pm_1 ? 3.141592653589793 * length : 0.0;
      break;
    case 1:
    case 2:
      var _destruct__k2r9zo = this.ko(shape, length, width);
      // Inline function 'kotlin.collections.component1' call

      var base = _destruct__k2r9zo.n(0);
      // Inline function 'kotlin.collections.component2' call

      var left = _destruct__k2r9zo.n(1);
      // Inline function 'kotlin.collections.component3' call

      var right = _destruct__k2r9zo.n(2);
      tmp = (edges.pm_1 ? base : 0.0) + (edges.rm_1 ? left : 0.0) + (edges.sm_1 ? right : 0.0);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
protoOf(Shapes).fn = function (shape, edges) {
  var tmp;
  switch (shape.f1_1) {
    case 0:
      tmp = edges.vm();
      break;
    case 3:
      tmp = edges.pm_1 ? 1 : 0;
      break;
    case 1:
    case 2:
      tmp = ((edges.pm_1 ? 1 : 0) + (edges.rm_1 ? 1 : 0) | 0) + (edges.sm_1 ? 1 : 0) | 0;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
protoOf(Shapes).io = function (shape, length, width, pieces, kerf) {
  if (!get_isTriangle(shape))
    return new Blank(length, width, emptyList());
  var b = length;
  var h = width;
  var p = this.jo(shape, b);
  var up = listOf_0([new Point(0.0, h), new Point(b, h), new Point(p, 0.0)]);
  if (pieces < 2)
    return new Blank(b, h, listOf(up));
  // Inline function 'kotlin.math.hypot' call
  var x = b - p;
  var side = hypot(x, h);
  var nx = h / side * kerf;
  var ny = (p - b) / side * kerf;
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([new Point(p, 0.0), new Point(b, h), new Point(b + p, 0.0)]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var tmp$ret$3 = new Point(item.do_1 + nx, item.eo_1 + ny);
    destination.l(tmp$ret$3);
  }
  var down = destination;
  var all = plus(up, down);
  // Inline function 'kotlin.collections.minOf' call
  var iterator = all.e();
  if (!iterator.f())
    throw NoSuchElementException_init_$Create$();
  var minValue = iterator.g().eo_1;
  while (iterator.f()) {
    var v = iterator.g().eo_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a = minValue;
    minValue = Math.min(a, v);
  }
  var minY = minValue;
  var shift = Shapes$blank$lambda(minY);
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_0 = all.e();
  if (!iterator_0.f())
    throw NoSuchElementException_init_$Create$();
  var maxValue = iterator_0.g().do_1;
  while (iterator_0.f()) {
    var v_0 = iterator_0.g().do_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_0 = maxValue;
    maxValue = Math.max(a_0, v_0);
  }
  var tmp = maxValue;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_1 = all.e();
  if (!iterator_1.f())
    throw NoSuchElementException_init_$Create$();
  var maxValue_0 = iterator_1.g().eo_1;
  while (iterator_1.f()) {
    var v_1 = iterator_1.g().eo_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_1 = maxValue_0;
    maxValue_0 = Math.max(a_1, v_1);
  }
  var tmp$ret$12 = maxValue_0;
  return new Blank(tmp, tmp$ret$12 - minY, listOf_0([shift(up), shift(down)]));
};
protoOf(Shapes).hn = function (part, kerf, fits) {
  if (!get_isTriangle(part.yc_1))
    return listOf(part);
  var single = blanks$of(part, kerf, 1, part.tc_1);
  if (part.tc_1 < 2)
    return listOf(single);
  var pair = blanks$of(part, kerf, 2, part.tc_1 / 2 | 0);
  if (!fits(pair))
    return listOf(single);
  return (part.tc_1 % 2 | 0) === 0 ? listOf(pair) : listOf_0([pair, single.zm(VOID, VOID, VOID, 1)]);
};
protoOf(Shapes).yl = function (outlines, x, y, blankWidth, rotated) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(outlines, 10));
  var _iterator__ex2g4s = outlines.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(item, 10));
    var _iterator__ex2g4s_0 = item.e();
    while (_iterator__ex2g4s_0.f()) {
      var item_0 = _iterator__ex2g4s_0.g();
      var tmp$ret$5 = rotated ? new Point(x + blankWidth - item_0.eo_1, y + item_0.do_1) : new Point(x + item_0.do_1, y + item_0.eo_1);
      destination_0.l(tmp$ret$5);
    }
    destination.l(destination_0);
  }
  return destination;
};
protoOf(Shapes).lo = function (points) {
  var sum = 0.0;
  var inductionVariable = 0;
  var last = points.h() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var a = points.n(i);
      var b = points.n((i + 1 | 0) % points.h() | 0);
      sum = sum + (a.do_1 * b.eo_1 - b.do_1 * a.eo_1);
    }
     while (inductionVariable <= last);
  // Inline function 'kotlin.math.abs' call
  var x = sum;
  return Math.abs(x) / 2;
};
var Shapes_instance;
function Shapes_getInstance() {
  return Shapes_instance;
}
function get_area(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.ke_1.f1_1) {
    case 0:
      tmp = _this__u8e3s4.he_1 * _this__u8e3s4.ie_1;
      break;
    case 3:
      var tmp0 = _this__u8e3s4.he_1;
      // Inline function 'kotlin.math.min' call

      var b = _this__u8e3s4.ie_1;
      var tmp_0 = 3.141592653589793 * Math.min(tmp0, b);
      var tmp0_0 = _this__u8e3s4.he_1;
      // Inline function 'kotlin.math.min' call

      var b_0 = _this__u8e3s4.ie_1;
      tmp = tmp_0 * Math.min(tmp0_0, b_0) / 4;
      break;
    case 1:
    case 2:
      // Inline function 'kotlin.collections.sumOf' call

      var sum = 0;
      var _iterator__ex2g4s = _this__u8e3s4.me_1.e();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.g();
        var tmp_1 = sum;
        sum = tmp_1 + Shapes_instance.lo(element);
      }

      tmp = sum;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function PartShape_RECTANGLE_getInstance() {
  PartShape_initEntries();
  return PartShape_RECTANGLE_instance;
}
function PartShape_RIGHT_TRIANGLE_getInstance() {
  PartShape_initEntries();
  return PartShape_RIGHT_TRIANGLE_instance;
}
function PartShape_ISOSCELES_TRIANGLE_getInstance() {
  PartShape_initEntries();
  return PartShape_ISOSCELES_TRIANGLE_instance;
}
function CutLine(openingId, openingLabel, piece, profile, length, quantity, cut, netLength) {
  netLength = netLength === VOID ? length : netLength;
  this.kj_1 = openingId;
  this.lj_1 = openingLabel;
  this.mj_1 = piece;
  this.nj_1 = profile;
  this.oj_1 = length;
  this.pj_1 = quantity;
  this.qj_1 = cut;
  this.rj_1 = netLength;
}
protoOf(CutLine).toString = function () {
  return 'CutLine(openingId=' + this.kj_1 + ', openingLabel=' + this.lj_1 + ', piece=' + this.mj_1 + ', profile=' + this.nj_1 + ', length=' + this.oj_1 + ', quantity=' + this.pj_1 + ', cut=' + this.qj_1.toString() + ', netLength=' + this.rj_1 + ')';
};
protoOf(CutLine).hashCode = function () {
  var result = getStringHashCode(this.kj_1);
  result = imul_0(result, 31) + getStringHashCode(this.lj_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.mj_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.nj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.oj_1) | 0;
  result = imul_0(result, 31) + this.pj_1 | 0;
  result = imul_0(result, 31) + this.qj_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.rj_1) | 0;
  return result;
};
protoOf(CutLine).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CutLine))
    return false;
  if (!(this.kj_1 === other.kj_1))
    return false;
  if (!(this.lj_1 === other.lj_1))
    return false;
  if (!(this.mj_1 === other.mj_1))
    return false;
  if (!(this.nj_1 === other.nj_1))
    return false;
  if (!equals(this.oj_1, other.oj_1))
    return false;
  if (!(this.pj_1 === other.pj_1))
    return false;
  if (!this.qj_1.equals(other.qj_1))
    return false;
  if (!equals(this.rj_1, other.rj_1))
    return false;
  return true;
};
function GlassLine(openingId, openingLabel, name, width, height, quantity) {
  this.sj_1 = openingId;
  this.tj_1 = openingLabel;
  this.uj_1 = name;
  this.vj_1 = width;
  this.wj_1 = height;
  this.xj_1 = quantity;
}
protoOf(GlassLine).mo = function () {
  return this.vj_1 * this.wj_1 / 1000000.0 * this.xj_1;
};
protoOf(GlassLine).toString = function () {
  return 'GlassLine(openingId=' + this.sj_1 + ', openingLabel=' + this.tj_1 + ', name=' + this.uj_1 + ', width=' + this.vj_1 + ', height=' + this.wj_1 + ', quantity=' + this.xj_1 + ')';
};
protoOf(GlassLine).hashCode = function () {
  var result = getStringHashCode(this.sj_1);
  result = imul_0(result, 31) + getStringHashCode(this.tj_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.uj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.vj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.wj_1) | 0;
  result = imul_0(result, 31) + this.xj_1 | 0;
  return result;
};
protoOf(GlassLine).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof GlassLine))
    return false;
  if (!(this.sj_1 === other.sj_1))
    return false;
  if (!(this.tj_1 === other.tj_1))
    return false;
  if (!(this.uj_1 === other.uj_1))
    return false;
  if (!equals(this.vj_1, other.vj_1))
    return false;
  if (!equals(this.wj_1, other.wj_1))
    return false;
  if (!(this.xj_1 === other.xj_1))
    return false;
  return true;
};
function AccessoryLine(name, unit, amount) {
  this.yj_1 = name;
  this.zj_1 = unit;
  this.ak_1 = amount;
}
protoOf(AccessoryLine).toString = function () {
  return 'AccessoryLine(name=' + this.yj_1 + ', unit=' + this.zj_1.toString() + ', amount=' + this.ak_1 + ')';
};
protoOf(AccessoryLine).hashCode = function () {
  var result = getStringHashCode(this.yj_1);
  result = imul_0(result, 31) + this.zj_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ak_1) | 0;
  return result;
};
protoOf(AccessoryLine).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof AccessoryLine))
    return false;
  if (!(this.yj_1 === other.yj_1))
    return false;
  if (!this.zj_1.equals(other.zj_1))
    return false;
  if (!equals(this.ak_1, other.ak_1))
    return false;
  return true;
};
var Kind_UNKNOWN_TYPE_instance;
var Kind_UNKNOWN_PROFILE_instance;
var Kind_TOO_SMALL_instance;
var Kind_TOO_LARGE_instance;
var Kind_NON_POSITIVE_PIECE_instance;
var Kind_BAD_QUANTITY_instance;
var Kind_entriesInitialized;
function Kind_initEntries() {
  if (Kind_entriesInitialized)
    return Unit_instance;
  Kind_entriesInitialized = true;
  Kind_UNKNOWN_TYPE_instance = new Kind('UNKNOWN_TYPE', 0);
  Kind_UNKNOWN_PROFILE_instance = new Kind('UNKNOWN_PROFILE', 1);
  Kind_TOO_SMALL_instance = new Kind('TOO_SMALL', 2);
  Kind_TOO_LARGE_instance = new Kind('TOO_LARGE', 3);
  Kind_NON_POSITIVE_PIECE_instance = new Kind('NON_POSITIVE_PIECE', 4);
  Kind_BAD_QUANTITY_instance = new Kind('BAD_QUANTITY', 5);
}
function Kind(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Kind_UNKNOWN_TYPE_getInstance() {
  Kind_initEntries();
  return Kind_UNKNOWN_TYPE_instance;
}
function Kind_UNKNOWN_PROFILE_getInstance() {
  Kind_initEntries();
  return Kind_UNKNOWN_PROFILE_instance;
}
function Kind_TOO_SMALL_getInstance() {
  Kind_initEntries();
  return Kind_TOO_SMALL_instance;
}
function Kind_TOO_LARGE_getInstance() {
  Kind_initEntries();
  return Kind_TOO_LARGE_instance;
}
function Kind_NON_POSITIVE_PIECE_getInstance() {
  Kind_initEntries();
  return Kind_NON_POSITIVE_PIECE_instance;
}
function Kind_BAD_QUANTITY_getInstance() {
  Kind_initEntries();
  return Kind_BAD_QUANTITY_instance;
}
function OpeningProblem(openingId, openingLabel, kind, detail) {
  detail = detail === VOID ? '' : detail;
  this.fj_1 = openingId;
  this.gj_1 = openingLabel;
  this.hj_1 = kind;
  this.ij_1 = detail;
}
protoOf(OpeningProblem).toString = function () {
  return 'OpeningProblem(openingId=' + this.fj_1 + ', openingLabel=' + this.gj_1 + ', kind=' + this.hj_1.toString() + ', detail=' + this.ij_1 + ')';
};
protoOf(OpeningProblem).hashCode = function () {
  var result = getStringHashCode(this.fj_1);
  result = imul_0(result, 31) + getStringHashCode(this.gj_1) | 0;
  result = imul_0(result, 31) + this.hj_1.hashCode() | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ij_1) | 0;
  return result;
};
protoOf(OpeningProblem).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof OpeningProblem))
    return false;
  if (!(this.fj_1 === other.fj_1))
    return false;
  if (!(this.gj_1 === other.gj_1))
    return false;
  if (!this.hj_1.equals(other.hj_1))
    return false;
  if (!(this.ij_1 === other.ij_1))
    return false;
  return true;
};
function CutList(cuts, glass, accessories, problems, cautions) {
  cautions = cautions === VOID ? emptyList() : cautions;
  this.aj_1 = cuts;
  this.bj_1 = glass;
  this.cj_1 = accessories;
  this.dj_1 = problems;
  this.ej_1 = cautions;
}
protoOf(CutList).jj = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.bj_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.mo();
  }
  return sum;
};
protoOf(CutList).toString = function () {
  return 'CutList(cuts=' + toString_1(this.aj_1) + ', glass=' + toString_1(this.bj_1) + ', accessories=' + toString_1(this.cj_1) + ', problems=' + toString_1(this.dj_1) + ', cautions=' + toString_1(this.ej_1) + ')';
};
protoOf(CutList).hashCode = function () {
  var result = hashCode_0(this.aj_1);
  result = imul_0(result, 31) + hashCode_0(this.bj_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.cj_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.dj_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.ej_1) | 0;
  return result;
};
protoOf(CutList).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CutList))
    return false;
  if (!equals(this.aj_1, other.aj_1))
    return false;
  if (!equals(this.bj_1, other.bj_1))
    return false;
  if (!equals(this.cj_1, other.cj_1))
    return false;
  if (!equals(this.dj_1, other.dj_1))
    return false;
  if (!equals(this.ej_1, other.ej_1))
    return false;
  return true;
};
function cutList$entered($system, limitW, limitH) {
  return '' + numberToInt(limitW + 2 * $system.ci_1) + '\xD7' + numberToInt(limitH + 2 * $system.ci_1);
}
function FrameCalculator() {
}
protoOf(FrameCalculator).no = function (v) {
  return round(v * 2.0) / 2.0;
};
protoOf(FrameCalculator).yi = function (system, openings) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var cuts = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var glass = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.linkedMapOf' call
  var acc = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var problems = ArrayList_init_$Create$();
  var _iterator__ex2g4s = openings.e();
  $l$loop_4: while (_iterator__ex2g4s.f()) {
    var o = _iterator__ex2g4s.g();
    var type = system.oo(o.xi_1);
    if (type == null) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new OpeningProblem(o.si_1, o.ti_1, Kind_UNKNOWN_TYPE_getInstance(), o.xi_1);
      problems.l(element);
      continue $l$loop_4;
    }
    if (o.wi_1 < 1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new OpeningProblem(o.si_1, o.ti_1, Kind_BAD_QUANTITY_getInstance());
      problems.l(element_0);
      continue $l$loop_4;
    }
    var w = o.ui_1 - 2 * system.ci_1;
    var h = o.vi_1 - 2 * system.ci_1;
    if (w < type.ni_1 || h < type.oi_1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = new OpeningProblem(o.si_1, o.ti_1, Kind_TOO_SMALL_getInstance(), cutList$entered(system, type.ni_1, type.oi_1));
      problems.l(element_1);
      continue $l$loop_4;
    }
    if (w > type.pi_1 || h > type.qi_1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_2 = new OpeningProblem(o.si_1, o.ti_1, Kind_TOO_LARGE_getInstance(), cutList$entered(system, type.pi_1, type.qi_1));
      problems.l(element_2);
      continue $l$loop_4;
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.ki_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.e();
    while (_iterator__ex2g4s_0.f()) {
      var item = _iterator__ex2g4s_0.g();
      var tmp$ret$10 = item.qo_1;
      destination.l(tmp$ret$10);
    }
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = distinct(destination);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = tmp0.e();
    while (_iterator__ex2g4s_1.f()) {
      var element_3 = _iterator__ex2g4s_1.g();
      if (system.vo(element_3) == null) {
        destination_0.l(element_3);
      }
    }
    var missing = destination_0;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!missing.m()) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_4 = new OpeningProblem(o.si_1, o.ti_1, Kind_UNKNOWN_PROFILE_getInstance(), joinToString_0(missing));
      problems.l(element_4);
      continue $l$loop_4;
    }
    // Inline function 'kotlin.collections.map' call
    var this_1 = type.ki_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_2 = this_1.e();
    while (_iterator__ex2g4s_2.f()) {
      var item_0 = _iterator__ex2g4s_2.g();
      var net = FrameCalculator_instance.no(item_0.ro_1.zo(w, h));
      var cutLength = item_0.uo_1 ? FrameCalculator_instance.no(net + 2 * system.bi_1) : net;
      var tmp$ret$18 = new CutLine(o.si_1, o.ti_1, item_0.po_1, item_0.qo_1, cutLength, imul_0(item_0.so_1, o.wi_1), item_0.to_1, net);
      destination_1.l(tmp$ret$18);
    }
    var lines = destination_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = type.li_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_3 = this_2.e();
    while (_iterator__ex2g4s_3.f()) {
      var item_1 = _iterator__ex2g4s_3.g();
      var tmp$ret$21 = new GlassLine(o.si_1, o.ti_1, item_1.ap_1, FrameCalculator_instance.no(item_1.bp_1.zo(w, h)), FrameCalculator_instance.no(item_1.cp_1.zo(w, h)), imul_0(item_1.dp_1, o.wi_1));
      destination_2.l(tmp$ret$21);
    }
    var glassLines = destination_2;
    var tmp$ret$22;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_4 = lines.e();
      while (_iterator__ex2g4s_4.f()) {
        var element_5 = _iterator__ex2g4s_4.g();
        if (element_5.rj_1 <= 0) {
          tmp$ret$22 = element_5;
          break $l$block;
        }
      }
      tmp$ret$22 = null;
    }
    var tmp0_safe_receiver = tmp$ret$22;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.mj_1;
    var tmp;
    if (tmp1_elvis_lhs == null) {
      var tmp$ret$24;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_5 = glassLines.e();
        while (_iterator__ex2g4s_5.f()) {
          var element_6 = _iterator__ex2g4s_5.g();
          if (element_6.vj_1 <= 0 || element_6.wj_1 <= 0) {
            tmp$ret$24 = element_6;
            break $l$block_0;
          }
        }
        tmp$ret$24 = null;
      }
      var tmp2_safe_receiver = tmp$ret$24;
      tmp = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.uj_1;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var badPiece = tmp;
    if (!(badPiece == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_7 = new OpeningProblem(o.si_1, o.ti_1, Kind_NON_POSITIVE_PIECE_getInstance(), badPiece);
      problems.l(element_7);
      continue $l$loop_4;
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_3 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_6 = lines.e();
    while (_iterator__ex2g4s_6.f()) {
      var element_8 = _iterator__ex2g4s_6.g();
      if (element_8.pj_1 > 0) {
        destination_3.l(element_8);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    addAll(cuts, destination_3);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_4 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_7 = glassLines.e();
    while (_iterator__ex2g4s_7.f()) {
      var element_9 = _iterator__ex2g4s_7.g();
      if (element_9.xj_1 > 0) {
        destination_4.l(element_9);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    addAll(glass, destination_4);
    var _iterator__ex2g4s_8 = type.mi_1.e();
    while (_iterator__ex2g4s_8.f()) {
      var a = _iterator__ex2g4s_8.g();
      var amount = a.gp_1.zo(w, h) * o.wi_1;
      if (amount > 0) {
        var key = to(a.ep_1, a.fp_1);
        var tmp3_elvis_lhs = acc.a1(key);
        // Inline function 'kotlin.collections.set' call
        var value = (tmp3_elvis_lhs == null ? 0.0 : tmp3_elvis_lhs) + amount;
        acc.k2(key, value);
      }
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(acc.h());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_9 = acc.d1().e();
  while (_iterator__ex2g4s_9.f()) {
    var item_2 = _iterator__ex2g4s_9.g();
    // Inline function 'kotlin.collections.component1' call
    var k = item_2.w();
    // Inline function 'kotlin.collections.component2' call
    var v = item_2.x();
    var tmp$ret$39 = new AccessoryLine(k.r7_1, k.s7_1, k.s7_1.equals(AccessoryUnit_METER_getInstance()) ? v / 1000.0 : round(v));
    destination_5.l(tmp$ret$39);
  }
  var accessories = destination_5;
  return new CutList(cuts, glass, accessories, problems, system.ai_1);
};
protoOf(FrameCalculator).hp = function (system, list, settings, miterAllowance) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = list.aj_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var tmp$ret$2 = item.nj_1;
    destination.l(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = distinct(destination);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination_0 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = tmp0.e();
  while (_iterator__ex2g4s_0.f()) {
    var element = _iterator__ex2g4s_0.g();
    var tmp0_safe_receiver = system.vo(element);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = new BarStock(element, tmp0_safe_receiver.fi_1, VOID, tmp0_safe_receiver.gi_1, VOID, element);
    }
    var tmp0_safe_receiver_0 = tmp;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination_0.l(tmp0_safe_receiver_0);
    }
  }
  var stocks = destination_0;
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_1 = list.aj_1;
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var index = 0;
  var _iterator__ex2g4s_1 = this_1.e();
  while (_iterator__ex2g4s_1.f()) {
    var item_0 = _iterator__ex2g4s_1.g();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var extra = item_0.qj_1.equals(Cut_MITER_getInstance()) ? miterAllowance : 0.0;
    var tmp$ret$14 = new LinearPart('p' + i, item_0.oj_1 + extra, item_0.pj_1, item_0.lj_1 + ' \xB7 ' + item_0.mj_1, item_0.nj_1);
    destination_1.l(tmp$ret$14);
  }
  var parts = destination_1;
  return LinearOptimizer_instance.df(stocks, parts, settings);
};
protoOf(FrameCalculator).zi = function (system, list, settings, miterAllowance, $super) {
  settings = settings === VOID ? new LinearSettings() : settings;
  miterAllowance = miterAllowance === VOID ? 0.0 : miterAllowance;
  return $super === VOID ? this.hp(system, list, settings, miterAllowance) : $super.hp.call(this, system, list, settings, miterAllowance);
};
var FrameCalculator_instance;
function FrameCalculator_getInstance() {
  return FrameCalculator_instance;
}
function Companion_12() {
}
protoOf(Companion_12).ip = function (value) {
  return new Formula(VOID, VOID, value);
};
var Companion_instance_12;
function Companion_getInstance_12() {
  return Companion_instance_12;
}
function $serializer() {
  $serializer_instance = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.Formula', this, 3);
  tmp0_serialDesc.fc('w', true);
  tmp0_serialDesc.fc('h', true);
  tmp0_serialDesc.fc('c', true);
  this.jp_1 = tmp0_serialDesc;
}
protoOf($serializer).ya = function () {
  return this.jp_1;
};
protoOf($serializer).gc = function () {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [DoubleSerializer_getInstance(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance()];
};
var $serializer_instance;
function $serializer_getInstance() {
  if ($serializer_instance == null)
    new $serializer();
  return $serializer_instance;
}
function Formula(w, h, c) {
  w = w === VOID ? 0.0 : w;
  h = h === VOID ? 0.0 : h;
  c = c === VOID ? 0.0 : c;
  this.wo_1 = w;
  this.xo_1 = h;
  this.yo_1 = c;
}
protoOf(Formula).zo = function (width, height) {
  return this.wo_1 * width + this.xo_1 * height + this.yo_1;
};
protoOf(Formula).toString = function () {
  return 'Formula(w=' + this.wo_1 + ', h=' + this.xo_1 + ', c=' + this.yo_1 + ')';
};
protoOf(Formula).hashCode = function () {
  var result = getNumberHashCode(this.wo_1);
  result = imul_0(result, 31) + getNumberHashCode(this.xo_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.yo_1) | 0;
  return result;
};
protoOf(Formula).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Formula))
    return false;
  if (!equals(this.wo_1, other.wo_1))
    return false;
  if (!equals(this.xo_1, other.xo_1))
    return false;
  if (!equals(this.yo_1, other.yo_1))
    return false;
  return true;
};
function _get_$cachedSerializer__te6jhj($this) {
  return $this.kp_1.x();
}
function Cut$Companion$_anonymous__fr14hf() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.Cut', values_2());
}
var Cut_SQUARE_instance;
var Cut_MITER_instance;
function values_2() {
  return [Cut_SQUARE_getInstance(), Cut_MITER_getInstance()];
}
function Companion_13() {
  Companion_instance_13 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.kp_1 = lazy(tmp_0, Cut$Companion$_anonymous__fr14hf);
}
protoOf(Companion_13).lp = function () {
  return _get_$cachedSerializer__te6jhj(this);
};
var Companion_instance_13;
function Companion_getInstance_13() {
  Cut_initEntries();
  if (Companion_instance_13 == null)
    new Companion_13();
  return Companion_instance_13;
}
var Cut_entriesInitialized;
function Cut_initEntries() {
  if (Cut_entriesInitialized)
    return Unit_instance;
  Cut_entriesInitialized = true;
  Cut_SQUARE_instance = new Cut_0('SQUARE', 0);
  Cut_MITER_instance = new Cut_0('MITER', 1);
  Companion_getInstance_13();
}
function Cut_0(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_14() {
}
var Companion_instance_14;
function Companion_getInstance_14() {
  return Companion_instance_14;
}
function $serializer_0() {
  $serializer_instance_0 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.Profile', this, 5);
  tmp0_serialDesc.fc('key', false);
  tmp0_serialDesc.fc('name', false);
  tmp0_serialDesc.fc('barLength', true);
  tmp0_serialDesc.fc('pricePerBar', true);
  tmp0_serialDesc.fc('kgPerMeter', true);
  this.mp_1 = tmp0_serialDesc;
}
protoOf($serializer_0).ya = function () {
  return this.mp_1;
};
protoOf($serializer_0).gc = function () {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), StringSerializer_getInstance(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance()];
};
var $serializer_instance_0;
function $serializer_getInstance_0() {
  if ($serializer_instance_0 == null)
    new $serializer_0();
  return $serializer_instance_0;
}
function Profile(key, name, barLength, pricePerBar, kgPerMeter) {
  barLength = barLength === VOID ? 6000.0 : barLength;
  pricePerBar = pricePerBar === VOID ? 0.0 : pricePerBar;
  kgPerMeter = kgPerMeter === VOID ? 0.0 : kgPerMeter;
  this.di_1 = key;
  this.ei_1 = name;
  this.fi_1 = barLength;
  this.gi_1 = pricePerBar;
  this.hi_1 = kgPerMeter;
}
protoOf(Profile).toString = function () {
  return 'Profile(key=' + this.di_1 + ', name=' + this.ei_1 + ', barLength=' + this.fi_1 + ', pricePerBar=' + this.gi_1 + ', kgPerMeter=' + this.hi_1 + ')';
};
protoOf(Profile).hashCode = function () {
  var result = getStringHashCode(this.di_1);
  result = imul_0(result, 31) + getStringHashCode(this.ei_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fi_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.gi_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.hi_1) | 0;
  return result;
};
protoOf(Profile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Profile))
    return false;
  if (!(this.di_1 === other.di_1))
    return false;
  if (!(this.ei_1 === other.ei_1))
    return false;
  if (!equals(this.fi_1, other.fi_1))
    return false;
  if (!equals(this.gi_1, other.gi_1))
    return false;
  if (!equals(this.hi_1, other.hi_1))
    return false;
  return true;
};
function PieceRule$Companion$$childSerializers$_anonymous__7vcfq8() {
  return Companion_getInstance_13().lp();
}
function Companion_15() {
  Companion_instance_15 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.np_1 = [null, null, null, null, lazy(tmp_0, PieceRule$Companion$$childSerializers$_anonymous__7vcfq8), null];
}
var Companion_instance_15;
function Companion_getInstance_15() {
  if (Companion_instance_15 == null)
    new Companion_15();
  return Companion_instance_15;
}
function $serializer_1() {
  $serializer_instance_1 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.PieceRule', this, 6);
  tmp0_serialDesc.fc('name', false);
  tmp0_serialDesc.fc('profile', false);
  tmp0_serialDesc.fc('length', false);
  tmp0_serialDesc.fc('quantity', false);
  tmp0_serialDesc.fc('cut', true);
  tmp0_serialDesc.fc('welded', true);
  this.op_1 = tmp0_serialDesc;
}
protoOf($serializer_1).ya = function () {
  return this.op_1;
};
protoOf($serializer_1).gc = function () {
  var tmp0_cached = Companion_getInstance_15().np_1;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), StringSerializer_getInstance(), $serializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[4].x(), BooleanSerializer_getInstance()];
};
var $serializer_instance_1;
function $serializer_getInstance_1() {
  if ($serializer_instance_1 == null)
    new $serializer_1();
  return $serializer_instance_1;
}
function PieceRule(name, profile, length, quantity, cut, welded) {
  Companion_getInstance_15();
  cut = cut === VOID ? Cut_SQUARE_getInstance() : cut;
  welded = welded === VOID ? false : welded;
  this.po_1 = name;
  this.qo_1 = profile;
  this.ro_1 = length;
  this.so_1 = quantity;
  this.to_1 = cut;
  this.uo_1 = welded;
}
protoOf(PieceRule).toString = function () {
  return 'PieceRule(name=' + this.po_1 + ', profile=' + this.qo_1 + ', length=' + this.ro_1.toString() + ', quantity=' + this.so_1 + ', cut=' + this.to_1.toString() + ', welded=' + this.uo_1 + ')';
};
protoOf(PieceRule).hashCode = function () {
  var result = getStringHashCode(this.po_1);
  result = imul_0(result, 31) + getStringHashCode(this.qo_1) | 0;
  result = imul_0(result, 31) + this.ro_1.hashCode() | 0;
  result = imul_0(result, 31) + this.so_1 | 0;
  result = imul_0(result, 31) + this.to_1.hashCode() | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.uo_1) | 0;
  return result;
};
protoOf(PieceRule).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PieceRule))
    return false;
  if (!(this.po_1 === other.po_1))
    return false;
  if (!(this.qo_1 === other.qo_1))
    return false;
  if (!this.ro_1.equals(other.ro_1))
    return false;
  if (!(this.so_1 === other.so_1))
    return false;
  if (!this.to_1.equals(other.to_1))
    return false;
  if (!(this.uo_1 === other.uo_1))
    return false;
  return true;
};
function Companion_16() {
}
var Companion_instance_16;
function Companion_getInstance_16() {
  return Companion_instance_16;
}
function $serializer_2() {
  $serializer_instance_2 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.GlassRule', this, 4);
  tmp0_serialDesc.fc('name', false);
  tmp0_serialDesc.fc('width', false);
  tmp0_serialDesc.fc('height', false);
  tmp0_serialDesc.fc('quantity', false);
  this.pp_1 = tmp0_serialDesc;
}
protoOf($serializer_2).ya = function () {
  return this.pp_1;
};
protoOf($serializer_2).gc = function () {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), $serializer_getInstance(), $serializer_getInstance(), IntSerializer_getInstance()];
};
var $serializer_instance_2;
function $serializer_getInstance_2() {
  if ($serializer_instance_2 == null)
    new $serializer_2();
  return $serializer_instance_2;
}
function GlassRule(name, width, height, quantity) {
  this.ap_1 = name;
  this.bp_1 = width;
  this.cp_1 = height;
  this.dp_1 = quantity;
}
protoOf(GlassRule).toString = function () {
  return 'GlassRule(name=' + this.ap_1 + ', width=' + this.bp_1.toString() + ', height=' + this.cp_1.toString() + ', quantity=' + this.dp_1 + ')';
};
protoOf(GlassRule).hashCode = function () {
  var result = getStringHashCode(this.ap_1);
  result = imul_0(result, 31) + this.bp_1.hashCode() | 0;
  result = imul_0(result, 31) + this.cp_1.hashCode() | 0;
  result = imul_0(result, 31) + this.dp_1 | 0;
  return result;
};
protoOf(GlassRule).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof GlassRule))
    return false;
  if (!(this.ap_1 === other.ap_1))
    return false;
  if (!this.bp_1.equals(other.bp_1))
    return false;
  if (!this.cp_1.equals(other.cp_1))
    return false;
  if (!(this.dp_1 === other.dp_1))
    return false;
  return true;
};
function _get_$cachedSerializer__te6jhj_0($this) {
  return $this.qp_1.x();
}
function AccessoryUnit$Companion$_anonymous__m6ctif() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.AccessoryUnit', values_3());
}
var AccessoryUnit_PIECE_instance;
var AccessoryUnit_METER_instance;
function values_3() {
  return [AccessoryUnit_PIECE_getInstance(), AccessoryUnit_METER_getInstance()];
}
function Companion_17() {
  Companion_instance_17 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.qp_1 = lazy(tmp_0, AccessoryUnit$Companion$_anonymous__m6ctif);
}
protoOf(Companion_17).lp = function () {
  return _get_$cachedSerializer__te6jhj_0(this);
};
var Companion_instance_17;
function Companion_getInstance_17() {
  AccessoryUnit_initEntries();
  if (Companion_instance_17 == null)
    new Companion_17();
  return Companion_instance_17;
}
var AccessoryUnit_entriesInitialized;
function AccessoryUnit_initEntries() {
  if (AccessoryUnit_entriesInitialized)
    return Unit_instance;
  AccessoryUnit_entriesInitialized = true;
  AccessoryUnit_PIECE_instance = new AccessoryUnit('PIECE', 0);
  AccessoryUnit_METER_instance = new AccessoryUnit('METER', 1);
  Companion_getInstance_17();
}
function AccessoryUnit(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function AccessoryRule$Companion$$childSerializers$_anonymous__7jetks() {
  return Companion_getInstance_17().lp();
}
function Companion_18() {
  Companion_instance_18 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.rp_1 = [null, lazy(tmp_0, AccessoryRule$Companion$$childSerializers$_anonymous__7jetks), null];
}
var Companion_instance_18;
function Companion_getInstance_18() {
  if (Companion_instance_18 == null)
    new Companion_18();
  return Companion_instance_18;
}
function $serializer_3() {
  $serializer_instance_3 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.AccessoryRule', this, 3);
  tmp0_serialDesc.fc('name', false);
  tmp0_serialDesc.fc('unit', false);
  tmp0_serialDesc.fc('amount', false);
  this.sp_1 = tmp0_serialDesc;
}
protoOf($serializer_3).ya = function () {
  return this.sp_1;
};
protoOf($serializer_3).gc = function () {
  var tmp0_cached = Companion_getInstance_18().rp_1;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), tmp0_cached[1].x(), $serializer_getInstance()];
};
var $serializer_instance_3;
function $serializer_getInstance_3() {
  if ($serializer_instance_3 == null)
    new $serializer_3();
  return $serializer_instance_3;
}
function AccessoryRule(name, unit, amount) {
  Companion_getInstance_18();
  this.ep_1 = name;
  this.fp_1 = unit;
  this.gp_1 = amount;
}
protoOf(AccessoryRule).toString = function () {
  return 'AccessoryRule(name=' + this.ep_1 + ', unit=' + this.fp_1.toString() + ', amount=' + this.gp_1.toString() + ')';
};
protoOf(AccessoryRule).hashCode = function () {
  var result = getStringHashCode(this.ep_1);
  result = imul_0(result, 31) + this.fp_1.hashCode() | 0;
  result = imul_0(result, 31) + this.gp_1.hashCode() | 0;
  return result;
};
protoOf(AccessoryRule).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof AccessoryRule))
    return false;
  if (!(this.ep_1 === other.ep_1))
    return false;
  if (!this.fp_1.equals(other.fp_1))
    return false;
  if (!this.gp_1.equals(other.gp_1))
    return false;
  return true;
};
function WindowType$Companion$$childSerializers$_anonymous__ow0na8() {
  return new ArrayListSerializer($serializer_getInstance_1());
}
function WindowType$Companion$$childSerializers$_anonymous__ow0na8_0() {
  return new ArrayListSerializer($serializer_getInstance_2());
}
function WindowType$Companion$$childSerializers$_anonymous__ow0na8_1() {
  return new ArrayListSerializer($serializer_getInstance_3());
}
function Companion_19() {
  Companion_instance_19 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  var tmp_1 = lazy(tmp_0, WindowType$Companion$$childSerializers$_anonymous__ow0na8);
  var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  var tmp_3 = lazy(tmp_2, WindowType$Companion$$childSerializers$_anonymous__ow0na8_0);
  var tmp_4 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.tp_1 = [null, null, tmp_1, tmp_3, lazy(tmp_4, WindowType$Companion$$childSerializers$_anonymous__ow0na8_1), null, null, null, null];
}
var Companion_instance_19;
function Companion_getInstance_19() {
  if (Companion_instance_19 == null)
    new Companion_19();
  return Companion_instance_19;
}
function $serializer_4() {
  $serializer_instance_4 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.WindowType', this, 9);
  tmp0_serialDesc.fc('id', false);
  tmp0_serialDesc.fc('name', false);
  tmp0_serialDesc.fc('pieces', false);
  tmp0_serialDesc.fc('glass', true);
  tmp0_serialDesc.fc('accessories', true);
  tmp0_serialDesc.fc('minWidth', true);
  tmp0_serialDesc.fc('minHeight', true);
  tmp0_serialDesc.fc('maxWidth', true);
  tmp0_serialDesc.fc('maxHeight', true);
  this.up_1 = tmp0_serialDesc;
}
protoOf($serializer_4).ya = function () {
  return this.up_1;
};
protoOf($serializer_4).gc = function () {
  var tmp0_cached = Companion_getInstance_19().tp_1;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), StringSerializer_getInstance(), tmp0_cached[2].x(), tmp0_cached[3].x(), tmp0_cached[4].x(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance()];
};
var $serializer_instance_4;
function $serializer_getInstance_4() {
  if ($serializer_instance_4 == null)
    new $serializer_4();
  return $serializer_instance_4;
}
function WindowType(id, name, pieces, glass, accessories, minWidth, minHeight, maxWidth, maxHeight) {
  Companion_getInstance_19();
  glass = glass === VOID ? emptyList() : glass;
  accessories = accessories === VOID ? emptyList() : accessories;
  minWidth = minWidth === VOID ? 300.0 : minWidth;
  minHeight = minHeight === VOID ? 300.0 : minHeight;
  maxWidth = maxWidth === VOID ? 6000.0 : maxWidth;
  maxHeight = maxHeight === VOID ? 3500.0 : maxHeight;
  this.ii_1 = id;
  this.ji_1 = name;
  this.ki_1 = pieces;
  this.li_1 = glass;
  this.mi_1 = accessories;
  this.ni_1 = minWidth;
  this.oi_1 = minHeight;
  this.pi_1 = maxWidth;
  this.qi_1 = maxHeight;
}
protoOf(WindowType).toString = function () {
  return 'WindowType(id=' + this.ii_1 + ', name=' + this.ji_1 + ', pieces=' + toString_1(this.ki_1) + ', glass=' + toString_1(this.li_1) + ', accessories=' + toString_1(this.mi_1) + ', minWidth=' + this.ni_1 + ', minHeight=' + this.oi_1 + ', maxWidth=' + this.pi_1 + ', maxHeight=' + this.qi_1 + ')';
};
protoOf(WindowType).hashCode = function () {
  var result = getStringHashCode(this.ii_1);
  result = imul_0(result, 31) + getStringHashCode(this.ji_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.ki_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.li_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.mi_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ni_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.oi_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.pi_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.qi_1) | 0;
  return result;
};
protoOf(WindowType).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof WindowType))
    return false;
  if (!(this.ii_1 === other.ii_1))
    return false;
  if (!(this.ji_1 === other.ji_1))
    return false;
  if (!equals(this.ki_1, other.ki_1))
    return false;
  if (!equals(this.li_1, other.li_1))
    return false;
  if (!equals(this.mi_1, other.mi_1))
    return false;
  if (!equals(this.ni_1, other.ni_1))
    return false;
  if (!equals(this.oi_1, other.oi_1))
    return false;
  if (!equals(this.pi_1, other.pi_1))
    return false;
  if (!equals(this.qi_1, other.qi_1))
    return false;
  return true;
};
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2() {
  return Companion_getInstance_22().lp();
}
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_0() {
  return new ArrayListSerializer($serializer_getInstance_0());
}
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_1() {
  return new ArrayListSerializer($serializer_getInstance_4());
}
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_2() {
  return new ArrayListSerializer(Companion_getInstance_21().lp());
}
function Companion_20() {
  Companion_instance_20 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  var tmp_1 = lazy(tmp_0, FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2);
  var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  var tmp_3 = lazy(tmp_2, FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_0);
  var tmp_4 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  var tmp_5 = lazy(tmp_4, FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_1);
  var tmp_6 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.xp_1 = [null, null, tmp_1, tmp_3, tmp_5, null, null, null, lazy(tmp_6, FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_2), null, null];
}
var Companion_instance_20;
function Companion_getInstance_20() {
  if (Companion_instance_20 == null)
    new Companion_20();
  return Companion_instance_20;
}
function FrameSystem(id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap) {
  Companion_getInstance_20();
  source = source === VOID ? '' : source;
  sourceDate = sourceDate === VOID ? '' : sourceDate;
  verified = verified === VOID ? false : verified;
  cautions = cautions === VOID ? emptyList() : cautions;
  weldPerEnd = weldPerEnd === VOID ? 0.0 : weldPerEnd;
  installGap = installGap === VOID ? 0.0 : installGap;
  this.sh_1 = id;
  this.th_1 = name;
  this.uh_1 = material;
  this.vh_1 = profiles;
  this.wh_1 = types;
  this.xh_1 = source;
  this.yh_1 = sourceDate;
  this.zh_1 = verified;
  this.ai_1 = cautions;
  this.bi_1 = weldPerEnd;
  this.ci_1 = installGap;
}
protoOf(FrameSystem).vo = function (key) {
  var tmp0 = this.vh_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (element.di_1 === key) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
};
protoOf(FrameSystem).oo = function (id) {
  var tmp0 = this.wh_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (element.ii_1 === id) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
};
protoOf(FrameSystem).yp = function (id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap) {
  return new FrameSystem(id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap);
};
protoOf(FrameSystem).ri = function (id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap, $super) {
  id = id === VOID ? this.sh_1 : id;
  name = name === VOID ? this.th_1 : name;
  material = material === VOID ? this.uh_1 : material;
  profiles = profiles === VOID ? this.vh_1 : profiles;
  types = types === VOID ? this.wh_1 : types;
  source = source === VOID ? this.xh_1 : source;
  sourceDate = sourceDate === VOID ? this.yh_1 : sourceDate;
  verified = verified === VOID ? this.zh_1 : verified;
  cautions = cautions === VOID ? this.ai_1 : cautions;
  weldPerEnd = weldPerEnd === VOID ? this.bi_1 : weldPerEnd;
  installGap = installGap === VOID ? this.ci_1 : installGap;
  return $super === VOID ? this.yp(id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap) : $super.yp.call(this, id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap);
};
protoOf(FrameSystem).toString = function () {
  return 'FrameSystem(id=' + this.sh_1 + ', name=' + this.th_1 + ', material=' + this.uh_1.toString() + ', profiles=' + toString_1(this.vh_1) + ', types=' + toString_1(this.wh_1) + ', source=' + this.xh_1 + ', sourceDate=' + this.yh_1 + ', verified=' + this.zh_1 + ', cautions=' + toString_1(this.ai_1) + ', weldPerEnd=' + this.bi_1 + ', installGap=' + this.ci_1 + ')';
};
protoOf(FrameSystem).hashCode = function () {
  var result = getStringHashCode(this.sh_1);
  result = imul_0(result, 31) + getStringHashCode(this.th_1) | 0;
  result = imul_0(result, 31) + this.uh_1.hashCode() | 0;
  result = imul_0(result, 31) + hashCode_0(this.vh_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.wh_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.xh_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.yh_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.zh_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.ai_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.bi_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ci_1) | 0;
  return result;
};
protoOf(FrameSystem).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof FrameSystem))
    return false;
  if (!(this.sh_1 === other.sh_1))
    return false;
  if (!(this.th_1 === other.th_1))
    return false;
  if (!this.uh_1.equals(other.uh_1))
    return false;
  if (!equals(this.vh_1, other.vh_1))
    return false;
  if (!equals(this.wh_1, other.wh_1))
    return false;
  if (!(this.xh_1 === other.xh_1))
    return false;
  if (!(this.yh_1 === other.yh_1))
    return false;
  if (!(this.zh_1 === other.zh_1))
    return false;
  if (!equals(this.ai_1, other.ai_1))
    return false;
  if (!equals(this.bi_1, other.bi_1))
    return false;
  if (!equals(this.ci_1, other.ci_1))
    return false;
  return true;
};
function _get_$cachedSerializer__te6jhj_1($this) {
  return $this.wp_1.x();
}
function Caution$Companion$_anonymous__kmwin0() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.Caution', values_4());
}
var Caution_WIND_LOAD_LIMIT_instance;
var Caution_MAX_SIZE_FROM_DIAGRAM_instance;
var Caution_WELD_ALLOWANCE_VARIES_instance;
var Caution_INSTALL_GAP_ASSUMED_instance;
var Caution_BAR_LENGTH_ASSUMED_instance;
var Caution_FOILED_END_TRIM_instance;
var Caution_CUT_ANGLE_ASSUMED_instance;
var Caution_INCOMPLETE_PIECES_instance;
function values_4() {
  return [Caution_WIND_LOAD_LIMIT_getInstance(), Caution_MAX_SIZE_FROM_DIAGRAM_getInstance(), Caution_WELD_ALLOWANCE_VARIES_getInstance(), Caution_INSTALL_GAP_ASSUMED_getInstance(), Caution_BAR_LENGTH_ASSUMED_getInstance(), Caution_FOILED_END_TRIM_getInstance(), Caution_CUT_ANGLE_ASSUMED_getInstance(), Caution_INCOMPLETE_PIECES_getInstance()];
}
function Companion_21() {
  Companion_instance_21 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.wp_1 = lazy(tmp_0, Caution$Companion$_anonymous__kmwin0);
}
protoOf(Companion_21).lp = function () {
  return _get_$cachedSerializer__te6jhj_1(this);
};
var Companion_instance_21;
function Companion_getInstance_21() {
  Caution_initEntries();
  if (Companion_instance_21 == null)
    new Companion_21();
  return Companion_instance_21;
}
var Caution_entriesInitialized;
function Caution_initEntries() {
  if (Caution_entriesInitialized)
    return Unit_instance;
  Caution_entriesInitialized = true;
  Caution_WIND_LOAD_LIMIT_instance = new Caution('WIND_LOAD_LIMIT', 0);
  Caution_MAX_SIZE_FROM_DIAGRAM_instance = new Caution('MAX_SIZE_FROM_DIAGRAM', 1);
  Caution_WELD_ALLOWANCE_VARIES_instance = new Caution('WELD_ALLOWANCE_VARIES', 2);
  Caution_INSTALL_GAP_ASSUMED_instance = new Caution('INSTALL_GAP_ASSUMED', 3);
  Caution_BAR_LENGTH_ASSUMED_instance = new Caution('BAR_LENGTH_ASSUMED', 4);
  Caution_FOILED_END_TRIM_instance = new Caution('FOILED_END_TRIM', 5);
  Caution_CUT_ANGLE_ASSUMED_instance = new Caution('CUT_ANGLE_ASSUMED', 6);
  Caution_INCOMPLETE_PIECES_instance = new Caution('INCOMPLETE_PIECES', 7);
  Companion_getInstance_21();
}
function Caution(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function _get_$cachedSerializer__te6jhj_2($this) {
  return $this.vp_1.x();
}
function Material$Companion$_anonymous__hqrsyg() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.Material', values_5());
}
var Material_ALUMINIUM_instance;
var Material_PVC_instance;
function values_5() {
  return [Material_ALUMINIUM_getInstance(), Material_PVC_getInstance()];
}
function Companion_22() {
  Companion_instance_22 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.vp_1 = lazy(tmp_0, Material$Companion$_anonymous__hqrsyg);
}
protoOf(Companion_22).lp = function () {
  return _get_$cachedSerializer__te6jhj_2(this);
};
var Companion_instance_22;
function Companion_getInstance_22() {
  Material_initEntries();
  if (Companion_instance_22 == null)
    new Companion_22();
  return Companion_instance_22;
}
var Material_entriesInitialized;
function Material_initEntries() {
  if (Material_entriesInitialized)
    return Unit_instance;
  Material_entriesInitialized = true;
  Material_ALUMINIUM_instance = new Material('ALUMINIUM', 0);
  Material_PVC_instance = new Material('PVC', 1);
  Companion_getInstance_22();
}
function Material(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_23() {
}
var Companion_instance_23;
function Companion_getInstance_23() {
  return Companion_instance_23;
}
function Opening(id, label, width, height, quantity, typeId) {
  quantity = quantity === VOID ? 1 : quantity;
  this.si_1 = id;
  this.ti_1 = label;
  this.ui_1 = width;
  this.vi_1 = height;
  this.wi_1 = quantity;
  this.xi_1 = typeId;
}
protoOf(Opening).toString = function () {
  return 'Opening(id=' + this.si_1 + ', label=' + this.ti_1 + ', width=' + this.ui_1 + ', height=' + this.vi_1 + ', quantity=' + this.wi_1 + ', typeId=' + this.xi_1 + ')';
};
protoOf(Opening).hashCode = function () {
  var result = getStringHashCode(this.si_1);
  result = imul_0(result, 31) + getStringHashCode(this.ti_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ui_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.vi_1) | 0;
  result = imul_0(result, 31) + this.wi_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.xi_1) | 0;
  return result;
};
protoOf(Opening).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Opening))
    return false;
  if (!(this.si_1 === other.si_1))
    return false;
  if (!(this.ti_1 === other.ti_1))
    return false;
  if (!equals(this.ui_1, other.ui_1))
    return false;
  if (!equals(this.vi_1, other.vi_1))
    return false;
  if (!(this.wi_1 === other.wi_1))
    return false;
  if (!(this.xi_1 === other.xi_1))
    return false;
  return true;
};
function Cut_SQUARE_getInstance() {
  Cut_initEntries();
  return Cut_SQUARE_instance;
}
function Cut_MITER_getInstance() {
  Cut_initEntries();
  return Cut_MITER_instance;
}
function AccessoryUnit_PIECE_getInstance() {
  AccessoryUnit_initEntries();
  return AccessoryUnit_PIECE_instance;
}
function AccessoryUnit_METER_getInstance() {
  AccessoryUnit_initEntries();
  return AccessoryUnit_METER_instance;
}
function Caution_WIND_LOAD_LIMIT_getInstance() {
  Caution_initEntries();
  return Caution_WIND_LOAD_LIMIT_instance;
}
function Caution_MAX_SIZE_FROM_DIAGRAM_getInstance() {
  Caution_initEntries();
  return Caution_MAX_SIZE_FROM_DIAGRAM_instance;
}
function Caution_WELD_ALLOWANCE_VARIES_getInstance() {
  Caution_initEntries();
  return Caution_WELD_ALLOWANCE_VARIES_instance;
}
function Caution_INSTALL_GAP_ASSUMED_getInstance() {
  Caution_initEntries();
  return Caution_INSTALL_GAP_ASSUMED_instance;
}
function Caution_BAR_LENGTH_ASSUMED_getInstance() {
  Caution_initEntries();
  return Caution_BAR_LENGTH_ASSUMED_instance;
}
function Caution_FOILED_END_TRIM_getInstance() {
  Caution_initEntries();
  return Caution_FOILED_END_TRIM_instance;
}
function Caution_CUT_ANGLE_ASSUMED_getInstance() {
  Caution_initEntries();
  return Caution_CUT_ANGLE_ASSUMED_instance;
}
function Caution_INCOMPLETE_PIECES_getInstance() {
  Caution_initEntries();
  return Caution_INCOMPLETE_PIECES_instance;
}
function Material_ALUMINIUM_getInstance() {
  Material_initEntries();
  return Material_ALUMINIUM_instance;
}
function Material_PVC_getInstance() {
  Material_initEntries();
  return Material_PVC_instance;
}
function w($this, factor, plus) {
  factor = factor === VOID ? 1.0 : factor;
  plus = plus === VOID ? 0.0 : plus;
  return new Formula(factor, VOID, plus);
}
function h($this, factor, plus) {
  factor = factor === VOID ? 1.0 : factor;
  plus = plus === VOID ? 0.0 : plus;
  return new Formula(VOID, factor, plus);
}
function k_0($this, value) {
  return Companion_instance_12.ip(value);
}
function pcs($this, name, n) {
  return new AccessoryRule(name, AccessoryUnit_PIECE_getInstance(), k_0($this, n));
}
function meters($this, name, f) {
  return new AccessoryRule(name, AccessoryUnit_METER_getInstance(), f);
}
function egyptSliding($this, id, name, leaves, leafW, leafH, glassW, glassH) {
  return new WindowType(id, name, listOf_0([new PieceRule('\u062D\u0644\u0642 \u0639\u0631\u0636', 'frame', w($this), 2, Cut_MITER_getInstance()), new PieceRule('\u062D\u0644\u0642 \u0627\u0631\u062A\u0641\u0627\u0639', 'frame', h($this), 2, Cut_MITER_getInstance()), new PieceRule('\u0636\u0644\u0641\u0629 \u0639\u0631\u0636', 'sash', leafW, imul_0(2, leaves), Cut_MITER_getInstance()), new PieceRule('\u0636\u0644\u0641\u0629 \u0627\u0631\u062A\u0641\u0627\u0639', 'sash', leafH, imul_0(2, leaves), Cut_MITER_getInstance())]), !(glassW == null) && !(glassH == null) ? listOf(new GlassRule('\u0632\u062C\u0627\u062C', glassW, glassH, leaves)) : emptyList(), listOf(pcs($this, '\u0639\u062C\u0644', 2.0 * leaves)));
}
function pvcFramePieces($this, steel) {
  return listOf_0([new PieceRule('Kasa yatay', 'frame', w($this), 2, Cut_MITER_getInstance(), true), new PieceRule('Kasa dikey', 'frame', h($this), 2, Cut_MITER_getInstance(), true), new PieceRule('Kasa sac\u0131 yatay', steel, w($this, VOID, -96.0), 2), new PieceRule('Kasa sac\u0131 dikey', steel, h($this, VOID, -96.0), 2)]);
}
function Presets() {
  Presets_instance = this;
  var tmp = this;
  var tmp3_material = Material_ALUMINIUM_getInstance();
  var tmp4_cautions = listOf(Caution_WIND_LOAD_LIMIT_getInstance());
  var tmp5_profiles = listOf_0([new Profile('jamba', 'Jamba', 6100.0), new Profile('riel', 'Riel', 6100.0), new Profile('zoclo', 'Zoclo', 6100.0), new Profile('cerco', 'Cerco', 6100.0), new Profile('traslape', 'Traslape', 6100.0)]);
  var tmp0_pieces = listOf_0([new PieceRule('Jamba', 'jamba', h(this), 2), new PieceRule('Riel', 'riel', w(this, VOID, -20.0), 2), new PieceRule('Zoclo', 'zoclo', w(this, 0.5, -2.0), 4), new PieceRule('Cerco', 'cerco', h(this, VOID, -66.0), 2), new PieceRule('Traslape', 'traslape', h(this, VOID, -66.0), 2)]);
  var tmp1_glass = listOf(new GlassRule('Vidrio 6 mm', w(this, 0.5, -84.0), h(this, VOID, -160.0), 2));
  var tmp2_accessories = listOf_0([meters(this, 'Vinil cu\xF1a', new Formula(2.0, 4.0)), meters(this, 'Felpa', new Formula(4.0, 6.0)), pcs(this, 'Empaque de hermeticidad', 4.0), pcs(this, 'Carretilla ajustable de baleros', 4.0), pcs(this, 'Broche mini 160 mm', 2.0), pcs(this, 'Flecha', 2.0), pcs(this, 'Contra', 2.0), pcs(this, 'Cortaviento', 2.0), pcs(this, 'Tapa dren con v\xE1lvula', 2.0), pcs(this, 'Tap\xF3n desag\xFCe', 1.0), pcs(this, 'Tapa traslape', 4.0), pcs(this, 'Calza de silic\xF3n', 4.0), pcs(this, 'Pija #8 \xD7 1"', 17.0), pcs(this, 'Pija #8 \xD7 1/2"', 4.0)]);
  var tmp6_types = listOf(new WindowType('slide2', 'Corrediza 2 hojas (XO/XX)', tmp0_pieces, tmp1_glass, tmp2_accessories, 804.0, 466.0, 1604.0, 1866.0));
  tmp.kh_1 = new FrameSystem('mx-s50', 'Corrediza Serie 50 (Cuprum uyumlu)', tmp3_material, tmp5_profiles, tmp6_types, 'Cuprum, Corrediza Serie 50 teknik katalog \u2013 Tabla de descuentos XO/XX', '2020-10', true, tmp4_cautions);
  var tmp_0 = this;
  var tmp2_material = Material_ALUMINIUM_getInstance();
  var tmp3_cautions = listOf(Caution_WIND_LOAD_LIMIT_getInstance());
  var tmp4_profiles = listOf_0([new Profile('jamba', 'Jamba', 6100.0), new Profile('riel', 'Riel-cabezal', 6100.0), new Profile('zoclo', 'Cabezal-zoclo', 6100.0), new Profile('cerco', 'Cerco', 5000.0), new Profile('traslape', 'Traslape', 6100.0)]);
  var tmp0_pieces_0 = listOf_0([new PieceRule('Riel-cabezal', 'riel', w(this, VOID, -26.0), 2), new PieceRule('Jamba', 'jamba', h(this), 2), new PieceRule('Cerco', 'cerco', h(this, VOID, -66.0), 2), new PieceRule('Cabezal-zoclo', 'zoclo', w(this, 0.5), 4), new PieceRule('Traslape', 'traslape', h(this, VOID, -66.0), 2)]);
  var tmp1_glass_0 = listOf(new GlassRule('Vidrio', w(this, 0.5, -104.0), h(this, VOID, -191.0), 2));
  var tmp5_types = listOf(new WindowType('slide2', 'Corrediza 2 hojas (XX)', tmp0_pieces_0, tmp1_glass_0, VOID, 1000.0, 666.0, 2400.0, 1866.0));
  tmp_0.lh_1 = new FrameSystem('mx-s70', 'Corrediza Serie 70 (Cuprum uyumlu)', tmp2_material, tmp4_profiles, tmp5_types, 'Cuprum, Corrediza Serie 70 teknik katalog \u2013 Tabla de descuentos XX', '2020-10', true, tmp3_cautions);
  this.mh_1 = listOf_0([Caution_INCOMPLETE_PIECES_getInstance(), Caution_CUT_ANGLE_ASSUMED_getInstance(), Caution_BAR_LENGTH_ASSUMED_getInstance()]);
  var tmp_1 = this;
  var tmp0_material = Material_ALUMINIUM_getInstance();
  var tmp1_cautions = this.mh_1;
  var tmp2_profiles = listOf_0([new Profile('frame', '\u062D\u0644\u0642', 6000.0), new Profile('sash', '\u0636\u0644\u0641\u0629', 6000.0)]);
  var tmp3_types = listOf_0([egyptSliding(this, 'slide2', '2 \u0636\u0644\u0641\u0629', 2, w(this, 0.5, -3.0), h(this, VOID, -84.0), w(this, 0.5, -147.5), h(this, VOID, -228.0)), egyptSliding(this, 'slide3', '3 \u0636\u0644\u0641\u0629', 3, w(this, 1.0 / 3, 70.0 / 3), h(this, VOID, -84.0), w(this, 1.0 / 3, -362.0 / 3), h(this, VOID, -228.0)), egyptSliding(this, 'slide4', '4 \u0636\u0644\u0641\u0629', 4, w(this, 0.25, 15.0), h(this, VOID, -84.0), w(this, 0.25, -129.0), h(this, VOID, -228.0))]);
  tmp_1.nh_1 = new FrameSystem('eg-jumbo', 'Jumbo \u0633\u062D\u0627\u0628 (Alumetal)', tmp0_material, tmp2_profiles, tmp3_types, 'alumital.org \u2013 \u062A\u062E\u0635\u064A\u0645\u0627\u062A \u0642\u0637\u0627\u0639 \u0627\u0644\u0648\u0645\u064A\u062A\u0627\u0644 \u062C\u0627\u0645\u0628\u0648 \u0648\u062A\u0627\u0646\u062C\u0648', '2017-12-12', false, tmp1_cautions);
  var tmp_2 = this;
  var tmp0_material_0 = Material_ALUMINIUM_getInstance();
  var tmp1_cautions_0 = this.mh_1;
  var tmp2_profiles_0 = listOf_0([new Profile('frame', '\u062D\u0644\u0642', 6000.0), new Profile('sash', '\u0636\u0644\u0641\u0629', 6000.0)]);
  var tmp3_types_0 = listOf_0([egyptSliding(this, 'slide2', '2 \u0636\u0644\u0641\u0629', 2, w(this, 0.5), h(this, VOID, -66.0), w(this, 0.5, -110.0), h(this, VOID, -176.0)), egyptSliding(this, 'slide4', '4 \u0636\u0644\u0641\u0629', 4, w(this, 0.25, 17.5), h(this, VOID, -66.0), w(this, 0.25, 17.5 - 110.0), h(this, VOID, -176.0))]);
  tmp_2.oh_1 = new FrameSystem('eg-ps', 'PS \u0635\u063A\u064A\u0631 \u0633\u062D\u0627\u0628 (Alumetal)', tmp0_material_0, tmp2_profiles_0, tmp3_types_0, 'sadikmosass2.blogspot.com \u2013 \u062A\u062E\u0635\u064A\u0645\u0627\u062A \u0627\u0644\u0627\u0644\u0648\u0645\u064A\u062A\u0627\u0644', '', false, tmp1_cautions_0);
  this.ph_1 = listOf_0([new Profile('frame', 'Kasa 6201', 6000.0), new Profile('sash', 'Kanat 6211', 6000.0), new Profile('mullion', 'Orta kay\u0131t 6221.1', 6000.0), new Profile('bead', 'Cam \xE7\u0131tas\u0131', 6000.0), new Profile('steel', 'Takviye sac\u0131 V026/V046', 6000.0), new Profile('steelFrameT', 'Kasa sac\u0131 V025/V045 (orta kay\u0131tl\u0131)', 6000.0), new Profile('steelMullion', 'Orta kay\u0131t sac\u0131 V128', 6000.0)]);
  var tmp_3 = this;
  var tmp6_material = Material_PVC_getInstance();
  var tmp7_cautions = listOf_0([Caution_MAX_SIZE_FROM_DIAGRAM_getInstance(), Caution_WELD_ALLOWANCE_VARIES_getInstance(), Caution_INSTALL_GAP_ASSUMED_getInstance(), Caution_BAR_LENGTH_ASSUMED_getInstance(), Caution_FOILED_END_TRIM_getInstance()]);
  var tmp8_profiles = this.ph_1;
  var tmp0_pieces_1 = plus(pvcFramePieces(this, 'steel'), listOf_0([new PieceRule('Kanat yatay', 'sash', w(this, VOID, -80.0), 2, Cut_MITER_getInstance(), true), new PieceRule('Kanat dikey', 'sash', h(this, VOID, -80.0), 2, Cut_MITER_getInstance(), true), new PieceRule('Kanat sac\u0131 yatay', 'steel', w(this, VOID, -202.0), 2), new PieceRule('Kanat sac\u0131 dikey', 'steel', h(this, VOID, -202.0), 2), new PieceRule('Cam \xE7\u0131tas\u0131 yatay', 'bead', w(this, VOID, -196.0), 2, Cut_MITER_getInstance()), new PieceRule('Cam \xE7\u0131tas\u0131 dikey', 'bead', h(this, VOID, -196.0), 2, Cut_MITER_getInstance())]));
  var tmp1_glass_1 = listOf(new GlassRule('Cam', w(this, VOID, -204.0), h(this, VOID, -204.0), 1));
  var tmp2_accessories_0 = listOf(pcs(this, 'Mente\u015Fe', 2.0));
  var tmp_4 = new WindowType('casement1', 'Tek kanat a\xE7\u0131l\u0131r', tmp0_pieces_1, tmp1_glass_1, tmp2_accessories_0, 580.0, 580.0);
  var tmp3_pieces = plus(pvcFramePieces(this, 'steelFrameT'), listOf_0([new PieceRule('Orta kay\u0131t', 'mullion', h(this, VOID, -88.0), 1), new PieceRule('Orta kay\u0131t sac\u0131', 'steelMullion', h(this, VOID, -116.0), 1), new PieceRule('Kanat yatay', 'sash', w(this, 0.5, -53.0), 4, Cut_MITER_getInstance(), true), new PieceRule('Kanat dikey', 'sash', h(this, VOID, -80.0), 4, Cut_MITER_getInstance(), true), new PieceRule('Kanat sac\u0131 yatay', 'steel', w(this, 0.5, -175.0), 4), new PieceRule('Kanat sac\u0131 dikey', 'steel', h(this, VOID, -202.0), 4), new PieceRule('Cam \xE7\u0131tas\u0131 yatay', 'bead', w(this, 0.5, -169.0), 4, Cut_MITER_getInstance()), new PieceRule('Cam \xE7\u0131tas\u0131 dikey', 'bead', h(this, VOID, -196.0), 4, Cut_MITER_getInstance())]));
  var tmp4_glass = listOf(new GlassRule('Cam', w(this, 0.5, -177.0), h(this, VOID, -204.0), 2));
  var tmp5_accessories = listOf(pcs(this, 'Mente\u015Fe', 4.0));
  var tmp9_types = listOf_0([tmp_4, new WindowType('casement2', '\xC7ift kanat + orta kay\u0131t', tmp3_pieces, tmp4_glass, tmp5_accessories, 1106.0, 580.0)]);
  tmp_3.qh_1 = new FrameSystem('pvc-k88', 'PVC 76 mm (K\xF6mmerling 88plus uyumlu)', tmp6_material, tmp8_profiles, tmp9_types, 'K\xF6mmerling 88plus, Profilkombinationen \u2013 Abzugsma\xDFe, Register 3.1', '2009-04', true, tmp7_cautions, 3.0, 20.0);
  this.rh_1 = listOf_0([this.kh_1, this.lh_1, this.nh_1, this.oh_1, this.qh_1]);
}
var Presets_instance;
function Presets_getInstance() {
  if (Presets_instance == null)
    new Presets();
  return Presets_instance;
}
function Materials(breakagePercent, perBox, m2PerBox, adhesiveKgPerM2, thickness, groutDensity, pricePerTile, pricePerM2, reuseOffcuts) {
  breakagePercent = breakagePercent === VOID ? 5.0 : breakagePercent;
  perBox = perBox === VOID ? null : perBox;
  m2PerBox = m2PerBox === VOID ? null : m2PerBox;
  adhesiveKgPerM2 = adhesiveKgPerM2 === VOID ? 5.0 : adhesiveKgPerM2;
  thickness = thickness === VOID ? 9.0 : thickness;
  groutDensity = groutDensity === VOID ? 1.6 : groutDensity;
  pricePerTile = pricePerTile === VOID ? null : pricePerTile;
  pricePerM2 = pricePerM2 === VOID ? null : pricePerM2;
  reuseOffcuts = reuseOffcuts === VOID ? true : reuseOffcuts;
  this.zp_1 = breakagePercent;
  this.aq_1 = perBox;
  this.bq_1 = m2PerBox;
  this.cq_1 = adhesiveKgPerM2;
  this.dq_1 = thickness;
  this.eq_1 = groutDensity;
  this.fq_1 = pricePerTile;
  this.gq_1 = pricePerM2;
  this.hq_1 = reuseOffcuts;
}
protoOf(Materials).toString = function () {
  return 'Materials(breakagePercent=' + this.zp_1 + ', perBox=' + this.aq_1 + ', m2PerBox=' + this.bq_1 + ', adhesiveKgPerM2=' + this.cq_1 + ', thickness=' + this.dq_1 + ', groutDensity=' + this.eq_1 + ', pricePerTile=' + this.fq_1 + ', pricePerM2=' + this.gq_1 + ', reuseOffcuts=' + this.hq_1 + ')';
};
protoOf(Materials).hashCode = function () {
  var result = getNumberHashCode(this.zp_1);
  result = imul_0(result, 31) + (this.aq_1 == null ? 0 : this.aq_1) | 0;
  result = imul_0(result, 31) + (this.bq_1 == null ? 0 : getNumberHashCode(this.bq_1)) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.cq_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.dq_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.eq_1) | 0;
  result = imul_0(result, 31) + (this.fq_1 == null ? 0 : getNumberHashCode(this.fq_1)) | 0;
  result = imul_0(result, 31) + (this.gq_1 == null ? 0 : getNumberHashCode(this.gq_1)) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.hq_1) | 0;
  return result;
};
protoOf(Materials).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Materials))
    return false;
  if (!equals(this.zp_1, other.zp_1))
    return false;
  if (!(this.aq_1 == other.aq_1))
    return false;
  if (!equals(this.bq_1, other.bq_1))
    return false;
  if (!equals(this.cq_1, other.cq_1))
    return false;
  if (!equals(this.dq_1, other.dq_1))
    return false;
  if (!equals(this.eq_1, other.eq_1))
    return false;
  if (!equals(this.fq_1, other.fq_1))
    return false;
  if (!equals(this.gq_1, other.gq_1))
    return false;
  if (!(this.hq_1 === other.hq_1))
    return false;
  return true;
};
function CutGroup(length, width, count, notched) {
  this.ch_1 = length;
  this.dh_1 = width;
  this.eh_1 = count;
  this.fh_1 = notched;
}
protoOf(CutGroup).toString = function () {
  return 'CutGroup(length=' + this.ch_1 + ', width=' + this.dh_1 + ', count=' + this.eh_1 + ', notched=' + this.fh_1 + ')';
};
protoOf(CutGroup).hashCode = function () {
  var result = this.ch_1;
  result = imul_0(result, 31) + this.dh_1 | 0;
  result = imul_0(result, 31) + this.eh_1 | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.fh_1) | 0;
  return result;
};
protoOf(CutGroup).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CutGroup))
    return false;
  if (!(this.ch_1 === other.ch_1))
    return false;
  if (!(this.dh_1 === other.dh_1))
    return false;
  if (!(this.eh_1 === other.eh_1))
    return false;
  if (!(this.fh_1 === other.fh_1))
    return false;
  return true;
};
function Estimate(areaM2, fullTiles, cutTiles, tilesForCuts, tilesNeeded, tilesToBuy, boxes, adhesiveKg, groutKg, cost, cutList) {
  this.jg_1 = areaM2;
  this.kg_1 = fullTiles;
  this.lg_1 = cutTiles;
  this.mg_1 = tilesForCuts;
  this.ng_1 = tilesNeeded;
  this.og_1 = tilesToBuy;
  this.pg_1 = boxes;
  this.qg_1 = adhesiveKg;
  this.rg_1 = groutKg;
  this.sg_1 = cost;
  this.tg_1 = cutList;
}
protoOf(Estimate).toString = function () {
  return 'Estimate(areaM2=' + this.jg_1 + ', fullTiles=' + this.kg_1 + ', cutTiles=' + this.lg_1 + ', tilesForCuts=' + this.mg_1 + ', tilesNeeded=' + this.ng_1 + ', tilesToBuy=' + this.og_1 + ', boxes=' + this.pg_1 + ', adhesiveKg=' + this.qg_1 + ', groutKg=' + this.rg_1 + ', cost=' + this.sg_1 + ', cutList=' + toString_1(this.tg_1) + ')';
};
protoOf(Estimate).hashCode = function () {
  var result = getNumberHashCode(this.jg_1);
  result = imul_0(result, 31) + this.kg_1 | 0;
  result = imul_0(result, 31) + this.lg_1 | 0;
  result = imul_0(result, 31) + this.mg_1 | 0;
  result = imul_0(result, 31) + this.ng_1 | 0;
  result = imul_0(result, 31) + this.og_1 | 0;
  result = imul_0(result, 31) + (this.pg_1 == null ? 0 : this.pg_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.qg_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.rg_1) | 0;
  result = imul_0(result, 31) + (this.sg_1 == null ? 0 : getNumberHashCode(this.sg_1)) | 0;
  result = imul_0(result, 31) + hashCode_0(this.tg_1) | 0;
  return result;
};
protoOf(Estimate).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Estimate))
    return false;
  if (!equals(this.jg_1, other.jg_1))
    return false;
  if (!(this.kg_1 === other.kg_1))
    return false;
  if (!(this.lg_1 === other.lg_1))
    return false;
  if (!(this.mg_1 === other.mg_1))
    return false;
  if (!(this.ng_1 === other.ng_1))
    return false;
  if (!(this.og_1 === other.og_1))
    return false;
  if (!(this.pg_1 == other.pg_1))
    return false;
  if (!equals(this.qg_1, other.qg_1))
    return false;
  if (!equals(this.rg_1, other.rg_1))
    return false;
  if (!equals(this.sg_1, other.sg_1))
    return false;
  if (!equals(this.tg_1, other.tg_1))
    return false;
  return true;
};
function cutList($this, cuts) {
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s = cuts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var key = new Triple(roundToInt(element.iq().ek_1), roundToInt(element.iq().fk_1), !element.jq());
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.k2(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var list = tmp;
    list.l(element);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(destination.h());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_0 = destination.d1().e();
  while (_iterator__ex2g4s_0.f()) {
    var item = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.component1' call
    var k = item.w();
    // Inline function 'kotlin.collections.component2' call
    var v = item.x();
    var tmp$ret$8 = new CutGroup(k.j9_1, k.k9_1, v.h(), k.l9_1);
    destination_0.l(tmp$ret$8);
  }
  var tmp_0 = destination_0;
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = Estimator$cutList$lambda;
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_12(tmp_1);
  var tmp_2 = Estimator$cutList$lambda_0(this_0);
  var tmp$ret$12 = new sam$kotlin_Comparator$0_12(tmp_2);
  return sortedWith(tmp_0, tmp$ret$12);
}
function sam$kotlin_Comparator$0_11(function_0) {
  this.kq_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_11).z6 = function (a, b) {
  return this.kq_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_11).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_11).o1 = function () {
  return this.kq_1;
};
protoOf(sam$kotlin_Comparator$0_11).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_11).hashCode = function () {
  return hashCode_0(this.o1());
};
function sam$kotlin_Comparator$0_12(function_0) {
  this.lq_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_12).z6 = function (a, b) {
  return this.lq_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_12).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_12).o1 = function () {
  return this.lq_1;
};
protoOf(sam$kotlin_Comparator$0_12).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_12).hashCode = function () {
  return hashCode_0(this.o1());
};
function Estimator$tilesForCuts$Need(w, h, simple) {
  this.mq_1 = w;
  this.nq_1 = h;
  this.oq_1 = simple;
}
protoOf(Estimator$tilesForCuts$Need).toString = function () {
  return 'Need(w=' + this.mq_1 + ', h=' + this.nq_1 + ', simple=' + this.oq_1 + ')';
};
protoOf(Estimator$tilesForCuts$Need).hashCode = function () {
  var result = getNumberHashCode(this.mq_1);
  result = imul_0(result, 31) + getNumberHashCode(this.nq_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.oq_1) | 0;
  return result;
};
protoOf(Estimator$tilesForCuts$Need).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Estimator$tilesForCuts$Need))
    return false;
  if (!equals(this.mq_1, other.mq_1))
    return false;
  if (!equals(this.nq_1, other.nq_1))
    return false;
  if (!(this.oq_1 === other.oq_1))
    return false;
  return true;
};
function Estimator$tilesForCuts$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.mq_1 * b.nq_1;
  var tmp$ret$2 = a.mq_1 * a.nq_1;
  return compareValues(tmp, tmp$ret$2);
}
function tilesForCuts$fits($tile, r, n) {
  return r.r7_1 >= n.mq_1 - 1.0E-6 && r.s7_1 >= n.nq_1 - 1.0E-6 || ($tile.sq() && r.r7_1 >= n.nq_1 - 1.0E-6 && r.s7_1 >= n.mq_1 - 1.0E-6);
}
function tilesForCuts$leftover($kerf, srcW, srcH, n) {
  var a = (srcW - n.mq_1 - $kerf) * srcH;
  var b = srcW * (srcH - n.nq_1 - $kerf);
  return a <= 0 && b <= 0 ? null : a >= b ? to(srcW - n.mq_1 - $kerf, srcH) : to(srcW, srcH - n.nq_1 - $kerf);
}
function Estimator$cutList$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.eh_1;
  var tmp$ret$2 = a.eh_1;
  return compareValues(tmp, tmp$ret$2);
}
function Estimator$cutList$lambda_0($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp_0 = imul_0(b.ch_1, b.dh_1);
      var tmp$ret$2 = imul_0(a.ch_1, a.dh_1);
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Estimator() {
}
protoOf(Estimator).ig = function (layout, materials) {
  var tile = layout.vg_1;
  var full = layout.tq().h();
  var cuts = layout.uq();
  var forCuts = materials.hq_1 ? this.yq(cuts, tile, layout.wg_1.xq_1) : cuts.h();
  var needed = full + forCuts | 0;
  // Inline function 'kotlin.math.ceil' call
  var x = needed * (1 + materials.zp_1 / 100) - 1.0E-9;
  var tmp$ret$0 = Math.ceil(x);
  var toBuy = numberToInt(tmp$ret$0);
  var tileM2 = tile.pq_1 * tile.qq_1 / 1000000.0;
  var tmp;
  if (!(materials.aq_1 == null) && materials.aq_1 > 0) {
    // Inline function 'kotlin.math.ceil' call
    var x_0 = toBuy / materials.aq_1;
    var tmp$ret$1 = Math.ceil(x_0);
    tmp = numberToInt(tmp$ret$1);
  } else if (!(materials.bq_1 == null) && materials.bq_1 > 0) {
    // Inline function 'kotlin.math.ceil' call
    var x_1 = toBuy * tileM2 / materials.bq_1 - 1.0E-9;
    var tmp$ret$2 = Math.ceil(x_1);
    tmp = numberToInt(tmp$ret$2);
  } else {
    tmp = null;
  }
  var boxes = tmp;
  var area = layout.ug_1.zq() / 1000000.0;
  var cost = !(materials.fq_1 == null) ? materials.fq_1 * toBuy : !(materials.gq_1 == null) ? materials.gq_1 * toBuy * tileM2 : null;
  return new Estimate(area, full, cuts.h(), forCuts, needed, toBuy, boxes, area * materials.cq_1, area * this.ar(tile, materials.dq_1, materials.eq_1), cost, cutList(this, cuts));
};
protoOf(Estimator).ar = function (tile, thickness, density) {
  return (tile.pq_1 + tile.qq_1) / (tile.pq_1 * tile.qq_1) * thickness * tile.rq_1 * density;
};
protoOf(Estimator).yq = function (cuts, tile, kerf) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(cuts, 10));
  var _iterator__ex2g4s = cuts.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var tmp$ret$2 = new Estimator$tilesForCuts$Need(item.iq().ek_1, item.iq().fk_1, item.jq());
    destination.l(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = Estimator$tilesForCuts$lambda;
  var tmp$ret$4 = new sam$kotlin_Comparator$0_11(tmp);
  var needs = sortedWith(destination, tmp$ret$4);
  // Inline function 'kotlin.collections.mutableListOf' call
  var pool = ArrayList_init_$Create$();
  var newTiles = 0;
  var _iterator__ex2g4s_0 = needs.e();
  while (_iterator__ex2g4s_0.f()) {
    var n = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = withIndex_0(pool);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = tmp0.e();
    while (_iterator__ex2g4s_1.f()) {
      var element = _iterator__ex2g4s_1.g();
      if (tilesForCuts$fits(tile, element.j7_1, n)) {
        destination_0.l(element);
      }
    }
    var tmp$ret$9;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = destination_0.e();
      if (!iterator.f()) {
        tmp$ret$9 = null;
        break $l$block_0;
      }
      var minElem = iterator.g();
      if (!iterator.f()) {
        tmp$ret$9 = minElem;
        break $l$block_0;
      }
      var it = minElem;
      var minValue = it.j7_1.r7_1 * it.j7_1.s7_1;
      do {
        var e = iterator.g();
        var v = e.j7_1.r7_1 * e.j7_1.s7_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.f());
      tmp$ret$9 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$9;
    var i = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.i7_1;
    if (!(i == null)) {
      var src = pool.z1(i);
      var _destruct__k2r9zo = src.r7_1 >= n.mq_1 - 1.0E-6 && src.s7_1 >= n.nq_1 - 1.0E-6 ? src : to(src.s7_1, src.r7_1);
      var sw = _destruct__k2r9zo.t7();
      var sh = _destruct__k2r9zo.u7();
      var tmp1_safe_receiver = tilesForCuts$leftover(kerf, sw, sh, n);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.plusAssign' call
        pool.l(tmp1_safe_receiver);
      }
    } else {
      newTiles = newTiles + 1 | 0;
      if (n.oq_1) {
        var tmp2_safe_receiver = tilesForCuts$leftover(kerf, tile.pq_1, tile.qq_1, n);
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.collections.plusAssign' call
          pool.l(tmp2_safe_receiver);
        }
      }
    }
  }
  return newTiles;
};
var Estimator_instance;
function Estimator_getInstance() {
  return Estimator_instance;
}
function Companion_24() {
  this.br_1 = 1.0E-6;
}
var Companion_instance_24;
function Companion_getInstance_24() {
  return Companion_instance_24;
}
function Rect(x, y, w, h) {
  this.ck_1 = x;
  this.dk_1 = y;
  this.ek_1 = w;
  this.fk_1 = h;
}
protoOf(Rect).cr = function () {
  return this.ck_1 + this.ek_1;
};
protoOf(Rect).dr = function () {
  return this.dk_1 + this.fk_1;
};
protoOf(Rect).pd = function () {
  return this.ek_1 * this.fk_1;
};
protoOf(Rect).er = function () {
  return this.ek_1 <= 1.0E-6 || this.fk_1 <= 1.0E-6;
};
protoOf(Rect).fr = function (o) {
  var tmp0 = this.ck_1;
  // Inline function 'kotlin.math.max' call
  var b = o.ck_1;
  var l = Math.max(tmp0, b);
  var tmp0_0 = this.dk_1;
  // Inline function 'kotlin.math.max' call
  var b_0 = o.dk_1;
  var t = Math.max(tmp0_0, b_0);
  var tmp0_1 = this.cr();
  // Inline function 'kotlin.math.min' call
  var b_1 = o.cr();
  var r = Math.min(tmp0_1, b_1);
  var tmp0_2 = this.dr();
  // Inline function 'kotlin.math.min' call
  var b_2 = o.dr();
  var b_3 = Math.min(tmp0_2, b_2);
  return r - l > 1.0E-6 && b_3 - t > 1.0E-6 ? new Rect(l, t, r - l, b_3 - t) : null;
};
protoOf(Rect).gr = function (o) {
  var tmp0_elvis_lhs = this.fr(o);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return listOf(this);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var i = tmp;
  // Inline function 'kotlin.collections.filterNot' call
  var tmp0 = listOf_0([new Rect(this.ck_1, this.dk_1, this.ek_1, i.dk_1 - this.dk_1), new Rect(this.ck_1, i.dr(), this.ek_1, this.dr() - i.dr()), new Rect(this.ck_1, i.dk_1, i.ck_1 - this.ck_1, i.fk_1), new Rect(i.cr(), i.dk_1, this.cr() - i.cr(), i.fk_1)]);
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.er()) {
      destination.l(element);
    }
  }
  return destination;
};
protoOf(Rect).toString = function () {
  return 'Rect(x=' + this.ck_1 + ', y=' + this.dk_1 + ', w=' + this.ek_1 + ', h=' + this.fk_1 + ')';
};
protoOf(Rect).hashCode = function () {
  var result = getNumberHashCode(this.ck_1);
  result = imul_0(result, 31) + getNumberHashCode(this.dk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ek_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fk_1) | 0;
  return result;
};
protoOf(Rect).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Rect))
    return false;
  if (!equals(this.ck_1, other.ck_1))
    return false;
  if (!equals(this.dk_1, other.dk_1))
    return false;
  if (!equals(this.ek_1, other.ek_1))
    return false;
  if (!equals(this.fk_1, other.fk_1))
    return false;
  return true;
};
function bounds(_this__u8e3s4) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = _this__u8e3s4.e();
  if (!iterator.f())
    throw NoSuchElementException_init_$Create$();
  var minValue = iterator.g().ck_1;
  while (iterator.f()) {
    var v = iterator.g().ck_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a = minValue;
    minValue = Math.min(a, v);
  }
  var l = minValue;
  // Inline function 'kotlin.collections.minOf' call
  var iterator_0 = _this__u8e3s4.e();
  if (!iterator_0.f())
    throw NoSuchElementException_init_$Create$();
  var minValue_0 = iterator_0.g().dk_1;
  while (iterator_0.f()) {
    var v_0 = iterator_0.g().dk_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = minValue_0;
    minValue_0 = Math.min(a_0, v_0);
  }
  var t = minValue_0;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_1 = _this__u8e3s4.e();
  if (!iterator_1.f())
    throw NoSuchElementException_init_$Create$();
  var maxValue = iterator_1.g().cr();
  while (iterator_1.f()) {
    var v_1 = iterator_1.g().cr();
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_1 = maxValue;
    maxValue = Math.max(a_1, v_1);
  }
  var tmp = maxValue - l;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_2 = _this__u8e3s4.e();
  if (!iterator_2.f())
    throw NoSuchElementException_init_$Create$();
  var maxValue_0 = iterator_2.g().dr();
  while (iterator_2.f()) {
    var v_2 = iterator_2.g().dr();
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_2 = maxValue_0;
    maxValue_0 = Math.max(a_2, v_2);
  }
  var tmp$ret$12 = maxValue_0;
  return new Rect(l, t, tmp, tmp$ret$12 - t);
}
function mod_0(a, m) {
  var r = a % m;
  return r < 0 ? r + m : r;
}
function Tile(length, width, joint) {
  joint = joint === VOID ? 2.0 : joint;
  this.pq_1 = length;
  this.qq_1 = width;
  this.rq_1 = joint;
  // Inline function 'kotlin.require' call
  if (!(this.pq_1 > 0 && this.qq_1 > 0)) {
    var message = 'Karo \xF6l\xE7\xFCs\xFC pozitif olmal\u0131';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.rq_1 >= 0)) {
    var message_0 = 'Derz negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(Tile).hr = function () {
  return this.pq_1 + this.rq_1;
};
protoOf(Tile).ir = function () {
  return this.qq_1 + this.rq_1;
};
protoOf(Tile).sq = function () {
  return this.pq_1 === this.qq_1;
};
protoOf(Tile).toString = function () {
  return 'Tile(length=' + this.pq_1 + ', width=' + this.qq_1 + ', joint=' + this.rq_1 + ')';
};
protoOf(Tile).hashCode = function () {
  var result = getNumberHashCode(this.pq_1);
  result = imul_0(result, 31) + getNumberHashCode(this.qq_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.rq_1) | 0;
  return result;
};
protoOf(Tile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tile))
    return false;
  if (!equals(this.pq_1, other.pq_1))
    return false;
  if (!equals(this.qq_1, other.qq_1))
    return false;
  if (!equals(this.rq_1, other.rq_1))
    return false;
  return true;
};
var Pattern_STRAIGHT_instance;
var Pattern_BRICK_HALF_instance;
var Pattern_BRICK_THIRD_instance;
var Pattern_entriesInitialized;
function Pattern_initEntries() {
  if (Pattern_entriesInitialized)
    return Unit_instance;
  Pattern_entriesInitialized = true;
  Pattern_STRAIGHT_instance = new Pattern('STRAIGHT', 0, 0.0);
  Pattern_BRICK_HALF_instance = new Pattern('BRICK_HALF', 1, 0.5);
  Pattern_BRICK_THIRD_instance = new Pattern('BRICK_THIRD', 2, 1.0 / 3.0);
}
function Pattern(name, ordinal, shift) {
  Enum.call(this, name, ordinal);
  this.lr_1 = shift;
}
var Start_CORNER_instance;
var Start_CENTER_instance;
var Start_AUTO_instance;
var Start_entriesInitialized;
function Start_initEntries() {
  if (Start_entriesInitialized)
    return Unit_instance;
  Start_entriesInitialized = true;
  Start_CORNER_instance = new Start('CORNER', 0);
  Start_CENTER_instance = new Start('CENTER', 1);
  Start_AUTO_instance = new Start('AUTO', 2);
}
function Start(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_25() {
}
protoOf(Companion_25).mr = function (width, height, openings) {
  return new Surface(listOf(new Rect(0.0, 0.0, width, height)), openings);
};
protoOf(Companion_25).dg = function (width, height, openings, $super) {
  openings = openings === VOID ? emptyList() : openings;
  return $super === VOID ? this.mr(width, height, openings) : $super.mr.call(this, width, height, openings);
};
protoOf(Companion_25).nr = function (width, height, notchW, notchH, openings) {
  // Inline function 'kotlin.require' call
  if (!((0.0 <= notchW ? notchW <= width : false) && (0.0 <= notchH ? notchH <= height : false))) {
    var message = 'Girinti y\xFCzeyden b\xFCy\xFCk';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var top = new Rect(0.0, 0.0, width, height - notchH);
  var bottom = new Rect(0.0, height - notchH, width - notchW, notchH);
  // Inline function 'kotlin.collections.filterNot' call
  var tmp0 = listOf_0([top, bottom]);
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.er()) {
      destination.l(element);
    }
  }
  return new Surface(destination, openings);
};
protoOf(Companion_25).eg = function (width, height, notchW, notchH, openings, $super) {
  openings = openings === VOID ? emptyList() : openings;
  return $super === VOID ? this.nr(width, height, notchW, notchH, openings) : $super.nr.call(this, width, height, notchW, notchH, openings);
};
var Companion_instance_25;
function Companion_getInstance_25() {
  return Companion_instance_25;
}
function Surface(areas, openings) {
  openings = openings === VOID ? emptyList() : openings;
  this.ah_1 = areas;
  this.bh_1 = openings;
  // Inline function 'kotlin.collections.isNotEmpty' call
  // Inline function 'kotlin.require' call
  if (!!this.ah_1.m()) {
    var message = 'Y\xFCzey bo\u015F';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(Surface).or = function () {
  return bounds(this.ah_1);
};
protoOf(Surface).zq = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ah_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    var tmp0 = this.bh_1;
    // Inline function 'kotlin.collections.fold' call
    var accumulator = listOf(element);
    var _iterator__ex2g4s_0 = tmp0.e();
    while (_iterator__ex2g4s_0.f()) {
      var element_0 = _iterator__ex2g4s_0.g();
      // Inline function 'kotlin.collections.flatMap' call
      var tmp0_0 = accumulator;
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s_1 = tmp0_0.e();
      while (_iterator__ex2g4s_1.f()) {
        var element_1 = _iterator__ex2g4s_1.g();
        var list = element_1.gr(element_0);
        addAll(destination, list);
      }
      accumulator = destination;
    }
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var _iterator__ex2g4s_2 = accumulator.e();
    while (_iterator__ex2g4s_2.f()) {
      var element_2 = _iterator__ex2g4s_2.g();
      var tmp_0 = sum_0;
      sum_0 = tmp_0 + element_2.pd();
    }
    sum = tmp + sum_0;
  }
  return sum;
};
protoOf(Surface).toString = function () {
  return 'Surface(areas=' + toString_1(this.ah_1) + ', openings=' + toString_1(this.bh_1) + ')';
};
protoOf(Surface).hashCode = function () {
  var result = hashCode_0(this.ah_1);
  result = imul_0(result, 31) + hashCode_0(this.bh_1) | 0;
  return result;
};
protoOf(Surface).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Surface))
    return false;
  if (!equals(this.ah_1, other.ah_1))
    return false;
  if (!equals(this.bh_1, other.bh_1))
    return false;
  return true;
};
function LayoutSettings(pattern, start, kerf) {
  pattern = pattern === VOID ? Pattern_STRAIGHT_getInstance() : pattern;
  start = start === VOID ? Start_AUTO_getInstance() : start;
  kerf = kerf === VOID ? 2.0 : kerf;
  this.vq_1 = pattern;
  this.wq_1 = start;
  this.xq_1 = kerf;
}
protoOf(LayoutSettings).toString = function () {
  return 'LayoutSettings(pattern=' + this.vq_1.toString() + ', start=' + this.wq_1.toString() + ', kerf=' + this.xq_1 + ')';
};
protoOf(LayoutSettings).hashCode = function () {
  var result = this.vq_1.hashCode();
  result = imul_0(result, 31) + this.wq_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.xq_1) | 0;
  return result;
};
protoOf(LayoutSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LayoutSettings))
    return false;
  if (!this.vq_1.equals(other.vq_1))
    return false;
  if (!this.wq_1.equals(other.wq_1))
    return false;
  if (!equals(this.xq_1, other.xq_1))
    return false;
  return true;
};
function LaidTile(tile, pieces) {
  this.gh_1 = tile;
  this.hh_1 = pieces;
}
protoOf(LaidTile).ih = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.hh_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.pd();
  }
  return sum >= this.gh_1.pd() - 0.001;
};
protoOf(LaidTile).iq = function () {
  return bounds(this.hh_1);
};
protoOf(LaidTile).jh = function () {
  var tmp;
  if (!this.ih()) {
    var tmp0 = this.iq().ek_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.iq().fk_1;
    tmp = Math.min(tmp0, b) < 5.0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(LaidTile).jq = function () {
  return !this.ih() && this.hh_1.h() === 1;
};
protoOf(LaidTile).toString = function () {
  return 'LaidTile(tile=' + this.gh_1.toString() + ', pieces=' + toString_1(this.hh_1) + ')';
};
protoOf(LaidTile).hashCode = function () {
  var result = this.gh_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.hh_1) | 0;
  return result;
};
protoOf(LaidTile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LaidTile))
    return false;
  if (!this.gh_1.equals(other.gh_1))
    return false;
  if (!equals(this.hh_1, other.hh_1))
    return false;
  return true;
};
function Layout(surface, tile, settings, originX, originY, tiles) {
  this.ug_1 = surface;
  this.vg_1 = tile;
  this.wg_1 = settings;
  this.xg_1 = originX;
  this.yg_1 = originY;
  this.zg_1 = tiles;
}
protoOf(Layout).tq = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.zg_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (element.ih()) {
      destination.l(element);
    }
  }
  return destination;
};
protoOf(Layout).uq = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.zg_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.ih() && !element.jh()) {
      destination.l(element);
    }
  }
  return destination;
};
protoOf(Layout).pr = function () {
  var tmp0 = this.uq();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.minOfOrNull' call
    var iterator = tmp0.e();
    if (!iterator.f()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var it = iterator.g();
    var tmp0_0 = it.iq().ek_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = it.iq().fk_1;
    var minValue = Math.min(tmp0_0, b);
    while (iterator.f()) {
      var it_0 = iterator.g();
      var tmp0_1 = it_0.iq().ek_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = it_0.iq().fk_1;
      var v = Math.min(tmp0_1, b_0);
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    tmp$ret$0 = minValue;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    var tmp0_2 = this.vg_1.pq_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_1 = this.vg_1.qq_1;
    tmp = Math.min(tmp0_2, b_1);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(Layout).qr = function () {
  return Planner_instance.rr(this.vg_1);
};
protoOf(Layout).sr = function () {
  return this.pr() < this.qr();
};
protoOf(Layout).toString = function () {
  return 'Layout(surface=' + this.ug_1.toString() + ', tile=' + this.vg_1.toString() + ', settings=' + this.wg_1.toString() + ', originX=' + this.xg_1 + ', originY=' + this.yg_1 + ', tiles=' + toString_1(this.zg_1) + ')';
};
protoOf(Layout).hashCode = function () {
  var result = this.ug_1.hashCode();
  result = imul_0(result, 31) + this.vg_1.hashCode() | 0;
  result = imul_0(result, 31) + this.wg_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.xg_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.yg_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.zg_1) | 0;
  return result;
};
protoOf(Layout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Layout))
    return false;
  if (!this.ug_1.equals(other.ug_1))
    return false;
  if (!this.vg_1.equals(other.vg_1))
    return false;
  if (!this.wg_1.equals(other.wg_1))
    return false;
  if (!equals(this.xg_1, other.xg_1))
    return false;
  if (!equals(this.yg_1, other.yg_1))
    return false;
  if (!equals(this.zg_1, other.zg_1))
    return false;
  return true;
};
function Pattern_STRAIGHT_getInstance() {
  Pattern_initEntries();
  return Pattern_STRAIGHT_instance;
}
function Pattern_BRICK_HALF_getInstance() {
  Pattern_initEntries();
  return Pattern_BRICK_HALF_instance;
}
function Pattern_BRICK_THIRD_getInstance() {
  Pattern_initEntries();
  return Pattern_BRICK_THIRD_instance;
}
function Start_CORNER_getInstance() {
  Start_initEntries();
  return Start_CORNER_instance;
}
function Start_CENTER_getInstance() {
  Start_initEntries();
  return Start_CENTER_instance;
}
function Start_AUTO_getInstance() {
  Start_initEntries();
  return Start_AUTO_instance;
}
function compareKeys($this, a, b) {
  var tmp0 = get_indices_0(a);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.y8_1;
    var last = tmp0.z8_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        // Inline function 'kotlin.math.abs' call
        var x = a.n(it) - b.n(it);
        if (Math.abs(x) > 1.0E-9) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    tmp$ret$0 = null;
  }
  var tmp0_safe_receiver = tmp$ret$0;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = compareTo(a.n(tmp0_safe_receiver), b.n(tmp0_safe_receiver));
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function candidates($this, lo, len, edges, size, pitch, shifts, enough) {
  var centers = centered($this, lo, len, size, pitch);
  // Inline function 'kotlin.math.floor' call
  var x = pitch / 0.5;
  var tmp$ret$0 = Math.floor(x);
  var n = numberToInt(tmp$ret$0);
  // Inline function 'kotlin.collections.map' call
  var this_0 = until(0, n);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.y8_1;
  var last = this_0.z8_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$3 = item * 0.5;
      destination.l(tmp$ret$3);
    }
     while (!(item === last));
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s = destination.e();
  while (_iterator__ex2g4s.f()) {
    var item_0 = _iterator__ex2g4s.g();
    var s = score(Planner_instance, item_0, edges, shifts, size, pitch);
    // Inline function 'kotlin.math.min' call
    var tmp$ret$7 = Math.min(s, enough);
    var tmp$ret$6 = to(item_0, listOf_0([tmp$ret$7, -cuts(Planner_instance, item_0, edges, shifts, size, pitch), s, -candidates$dist(centers, pitch, item_0)]));
    destination_0.l(tmp$ret$6);
  }
  var tmp = destination_0;
  var tmp_0 = Planner$candidates$lambda;
  var ranked = sortedWith(tmp, new sam$kotlin_Comparator$0_13(tmp_0));
  // Inline function 'kotlin.collections.mutableListOf' call
  var picked = ArrayList_init_$Create$();
  var seen = HashSet_init_$Create$();
  var _iterator__ex2g4s_0 = ranked.e();
  $l$loop: while (_iterator__ex2g4s_0.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_0.g();
    var o = _destruct__k2r9zo.t7();
    var k = _destruct__k2r9zo.u7();
    var sig = to(numberToInt(-k.n(1)), roundToLong(k.n(2)));
    if (seen.l(sig)) {
      // Inline function 'kotlin.collections.plusAssign' call
      picked.l(o);
    }
    if (picked.h() >= 6)
      break $l$loop;
  }
  // Inline function 'kotlin.collections.distinctBy' call
  var this_1 = plus(plus(listOf(lo), centers), picked);
  var set = HashSet_init_$Create$();
  var list = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = this_1.e();
  while (_iterator__ex2g4s_1.f()) {
    var e = _iterator__ex2g4s_1.g();
    var key = roundToLong(mod_0(e, pitch) * 2);
    if (set.l(key)) {
      list.l(e);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(list, 10));
  var _iterator__ex2g4s_2 = list.e();
  while (_iterator__ex2g4s_2.f()) {
    var item_1 = _iterator__ex2g4s_2.g();
    var tmp$ret$14 = to(item_1, candidates$dist(centers, pitch, item_1));
    destination_1.l(tmp$ret$14);
  }
  return destination_1;
}
function Edge(pos, after) {
  this.tr_1 = pos;
  this.ur_1 = after;
}
protoOf(Edge).toString = function () {
  return 'Edge(pos=' + this.tr_1 + ', after=' + this.ur_1 + ')';
};
protoOf(Edge).hashCode = function () {
  var result = getNumberHashCode(this.tr_1);
  result = imul_0(result, 31) + getBooleanHashCode(this.ur_1) | 0;
  return result;
};
protoOf(Edge).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Edge))
    return false;
  if (!equals(this.tr_1, other.tr_1))
    return false;
  if (!(this.ur_1 === other.ur_1))
    return false;
  return true;
};
function score($this, origin, edges, shifts, size, pitch) {
  var m = size;
  var _iterator__ex2g4s = edges.e();
  while (_iterator__ex2g4s.f()) {
    var e = _iterator__ex2g4s.g();
    var _iterator__ex2g4s_0 = shifts.e();
    while (_iterator__ex2g4s_0.f()) {
      var s = _iterator__ex2g4s_0.g();
      var tmp0 = m;
      // Inline function 'kotlin.math.min' call
      var b = $this.vr(e, origin, s, size, pitch);
      m = Math.min(tmp0, b);
    }
  }
  return m;
}
function cuts($this, origin, edges, shifts, size, pitch) {
  var n = 0;
  var _iterator__ex2g4s = edges.e();
  while (_iterator__ex2g4s.f()) {
    var e = _iterator__ex2g4s.g();
    var _iterator__ex2g4s_0 = shifts.e();
    while (_iterator__ex2g4s_0.f()) {
      var s = _iterator__ex2g4s_0.g();
      if ($this.vr(e, origin, s, size, pitch) < size - 1.0E-6) {
        n = n + 1 | 0;
      }
    }
  }
  return n;
}
function centered($this, lo, len, size, pitch) {
  var c = lo + len / 2;
  return listOf_0([mod_0(c - size / 2, pitch), mod_0(c + (pitch - size) / 2, pitch)]);
}
function origin($this, start, lo, len, edges, size, pitch, shifts, enough) {
  var centers = centered($this, lo, len, size, pitch);
  var tmp;
  switch (start.f1_1) {
    case 0:
      tmp = lo;
      break;
    case 1:
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.maxBy' call
        var iterator = centers.e();
        if (!iterator.f())
          throw NoSuchElementException_init_$Create$();
        var maxElem = iterator.g();
        if (!iterator.f()) {
          tmp$ret$0 = maxElem;
          break $l$block;
        }
        var it = maxElem;
        var maxValue = score(Planner_instance, it, edges, shifts, size, pitch);
        do {
          var e = iterator.g();
          var v = score(Planner_instance, e, edges, shifts, size, pitch);
          if (compareTo(maxValue, v) < 0) {
            maxElem = e;
            maxValue = v;
          }
        }
         while (iterator.f());
        tmp$ret$0 = maxElem;
      }

      tmp = tmp$ret$0;
      break;
    case 2:
      var tmp_0 = Planner$origin$lambda;
      var better = new sam$kotlin_Comparator$0_14(tmp_0);
      var best = centers.n(0);
      var bestKey = origin$key(edges, shifts, size, pitch, enough, centers, best);
      // Inline function 'kotlin.math.floor' call

      var x = pitch / 0.5;
      var tmp$ret$3 = Math.floor(x);
      var n = numberToInt(tmp$ret$3);
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var o = i * 0.5;
          var k = origin$key(edges, shifts, size, pitch, enough, centers, o);
          if (better.compare(k, bestKey) > 0) {
            best = o;
            bestKey = k;
          }
        }
         while (inductionVariable < n);
      tmp = best;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function rowShifts($this, tile, pattern) {
  var tmp;
  switch (pattern.f1_1) {
    case 0:
      tmp = listOf(0.0);
      break;
    case 1:
      tmp = listOf_0([0.0, tile.hr() / 2]);
      break;
    case 2:
      tmp = listOf_0([0.0, tile.hr() / 3, 2 * tile.hr() / 3]);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function sam$kotlin_Comparator$0_13(function_0) {
  this.wr_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_13).z6 = function (a, b) {
  return this.wr_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_13).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_13).o1 = function () {
  return this.wr_1;
};
protoOf(sam$kotlin_Comparator$0_13).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_13).hashCode = function () {
  return hashCode_0(this.o1());
};
function sam$kotlin_Comparator$0_14(function_0) {
  this.xr_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_14).z6 = function (a, b) {
  return this.xr_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_14).compare = function (a, b) {
  return this.z6(a, b);
};
protoOf(sam$kotlin_Comparator$0_14).o1 = function () {
  return this.xr_1;
};
protoOf(sam$kotlin_Comparator$0_14).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.o1(), other.o1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_14).hashCode = function () {
  return hashCode_0(this.o1());
};
function candidates$dist(centers, $pitch, a) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = centers.e();
  if (!iterator.f())
    throw NoSuchElementException_init_$Create$();
  var c = iterator.g();
  // Inline function 'kotlin.math.abs' call
  var x = mod_0(a, $pitch) - c;
  var d = Math.abs(x);
  // Inline function 'kotlin.math.min' call
  var b = $pitch - d;
  var minValue = Math.min(d, b);
  while (iterator.f()) {
    var c_0 = iterator.g();
    // Inline function 'kotlin.math.abs' call
    var x_0 = mod_0(a, $pitch) - c_0;
    var d_0 = Math.abs(x_0);
    // Inline function 'kotlin.math.min' call
    var b_0 = $pitch - d_0;
    var v = Math.min(d_0, b_0);
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = minValue;
    minValue = Math.min(a_0, v);
  }
  return minValue;
}
function Planner$candidates$lambda(a, b) {
  return compareKeys(Planner_instance, b.s7_1, a.s7_1);
}
function edges$lo($vertical, r) {
  return $vertical ? r.ck_1 : r.dk_1;
}
function edges$hi($vertical, r) {
  return $vertical ? r.cr() : r.dr();
}
function edges$spanLo($vertical, r) {
  return $vertical ? r.dk_1 : r.ck_1;
}
function edges$spanHi($vertical, r) {
  return $vertical ? r.dr() : r.cr();
}
function edges$covered($vertical, pos, a, others, atHigh) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(others, Collection)) {
      tmp = others.m();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = others.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      var tmp_0;
      var tmp_1;
      var tmp_2;
      if (!(element === a)) {
        // Inline function 'kotlin.math.abs' call
        var x = (atHigh ? edges$lo($vertical, element) : edges$hi($vertical, element)) - pos;
        tmp_2 = Math.abs(x) < 1.0E-6;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp_1 = edges$spanLo($vertical, element) <= edges$spanLo($vertical, a) + 1.0E-6;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = edges$spanHi($vertical, element) >= edges$spanHi($vertical, a) - 1.0E-6;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
}
function origin$dist(centers, $pitch, a) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = centers.e();
  if (!iterator.f())
    throw NoSuchElementException_init_$Create$();
  // Inline function 'kotlin.math.abs' call
  var x = a - iterator.g();
  var d = Math.abs(x);
  // Inline function 'kotlin.math.min' call
  var b = $pitch - d;
  var minValue = Math.min(d, b);
  while (iterator.f()) {
    // Inline function 'kotlin.math.abs' call
    var x_0 = a - iterator.g();
    var d_0 = Math.abs(x_0);
    // Inline function 'kotlin.math.min' call
    var b_0 = $pitch - d_0;
    var v = Math.min(d_0, b_0);
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = minValue;
    minValue = Math.min(a_0, v);
  }
  return minValue;
}
function origin$key($edges, $shifts, $size, $pitch, $enough, centers, o) {
  var s = score(Planner_instance, o, $edges, $shifts, $size, $pitch);
  // Inline function 'kotlin.math.min' call
  var tmp$ret$0 = Math.min(s, $enough);
  return listOf_0([tmp$ret$0, -cuts(Planner_instance, o, $edges, $shifts, $size, $pitch), s, -origin$dist(centers, $pitch, o)]);
}
function Planner$origin$lambda(a, b) {
  var tmp0 = get_indices_0(a);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.y8_1;
    var last = tmp0.z8_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        // Inline function 'kotlin.math.abs' call
        var x = a.n(it) - b.n(it);
        if (Math.abs(x) > 1.0E-9) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    tmp$ret$0 = null;
  }
  var tmp0_safe_receiver = tmp$ret$0;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = compareTo(a.n(tmp0_safe_receiver), b.n(tmp0_safe_receiver));
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function Planner() {
  this.fg_1 = 0.5;
  this.gg_1 = 5.0;
}
protoOf(Planner).hg = function (surface, tile, settings) {
  var b = surface.or();
  var rowShifts_0 = rowShifts(this, tile, settings.vq_1);
  var enough = this.rr(tile);
  var xEdges = this.yr(surface, true);
  var yEdges = this.yr(surface, false);
  if (!settings.wq_1.equals(Start_AUTO_getInstance())) {
    var ox = origin(this, settings.wq_1, b.ck_1, b.ek_1, xEdges, tile.pq_1, tile.hr(), rowShifts_0, enough);
    var oy = origin(this, settings.wq_1, b.dk_1, b.fk_1, yEdges, tile.qq_1, tile.ir(), listOf(0.0), enough);
    return new Layout(surface, tile, settings, ox, oy, this.zr(surface, tile, settings.vq_1, ox, oy));
  }
  var xs = candidates(this, b.ck_1, b.ek_1, xEdges, tile.pq_1, tile.hr(), rowShifts_0, enough);
  var ys = candidates(this, b.dk_1, b.fk_1, yEdges, tile.qq_1, tile.ir(), listOf(0.0), enough);
  var best = null;
  var bestKey = null;
  var _iterator__ex2g4s = xs.e();
  while (_iterator__ex2g4s.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.g();
    var ox_0 = _destruct__k2r9zo.t7();
    var dx = _destruct__k2r9zo.u7();
    var _iterator__ex2g4s_0 = ys.e();
    while (_iterator__ex2g4s_0.f()) {
      var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.g();
      var oy_0 = _destruct__k2r9zo_0.t7();
      var dy = _destruct__k2r9zo_0.u7();
      var layout = new Layout(surface, tile, settings, ox_0, oy_0, this.zr(surface, tile, settings.vq_1, ox_0, oy_0));
      var tiles = layout.tq().h() + Estimator_instance.yq(layout.uq(), tile, settings.xq_1) | 0;
      var tmp = layout.sr() ? 0.0 : 1.0;
      var tmp_0 = -tiles;
      var tmp0 = layout.pr();
      // Inline function 'kotlin.math.min' call
      var b_0 = enough * 4;
      var tmp$ret$0 = Math.min(tmp0, b_0);
      var key = listOf_0([tmp, tmp_0, tmp$ret$0, -(dx + dy)]);
      if (bestKey == null || compareKeys(this, key, bestKey) > 0) {
        best = layout;
        bestKey = key;
      }
    }
  }
  return ensureNotNull(best);
};
protoOf(Planner).yr = function (surface, vertical) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var _iterator__ex2g4s = surface.ah_1.e();
  while (_iterator__ex2g4s.f()) {
    var a = _iterator__ex2g4s.g();
    if (!edges$covered(vertical, edges$lo(vertical, a), a, surface.ah_1, false)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Edge(edges$lo(vertical, a), true);
      out.l(element);
    }
    if (!edges$covered(vertical, edges$hi(vertical, a), a, surface.ah_1, true)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new Edge(edges$hi(vertical, a), false);
      out.l(element_0);
    }
  }
  var _iterator__ex2g4s_0 = surface.bh_1.e();
  while (_iterator__ex2g4s_0.f()) {
    var o = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = new Edge(edges$lo(vertical, o), false);
    out.l(element_1);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_2 = new Edge(edges$hi(vertical, o), true);
    out.l(element_2);
  }
  return out;
};
protoOf(Planner).vr = function (edge, origin, shift, size, pitch) {
  var rel = mod_0(edge.tr_1 - origin - shift, pitch);
  if (rel < 1.0E-6 || rel >= size - 1.0E-6)
    return size;
  var piece = edge.ur_1 ? size - rel : rel;
  return piece < 5.0 ? size : piece;
};
protoOf(Planner).rr = function (tile) {
  var tmp0 = tile.pq_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = tile.qq_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b_0 = Math.min(tmp0, b) / 3;
  return Math.min(50.0, b_0);
};
protoOf(Planner).zr = function (surface, tile, pattern, ox, oy) {
  var b = surface.or();
  var px = tile.hr();
  var py = tile.ir();
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  // Inline function 'kotlin.math.floor' call
  var x = (b.dk_1 - oy) / py;
  var tmp$ret$1 = Math.floor(x);
  var r0 = numberToInt(tmp$ret$1) - 1 | 0;
  // Inline function 'kotlin.math.ceil' call
  var x_0 = (b.dr() - oy) / py;
  var tmp$ret$2 = Math.ceil(x_0);
  var r1 = numberToInt(tmp$ret$2);
  var inductionVariable = r0;
  if (inductionVariable <= r1)
    $l$loop: do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var ty = oy + r * py;
      if (ty >= b.dr() || ty + tile.qq_1 <= b.dk_1)
        continue $l$loop;
      var x0 = ox + mod_0(r * pattern.lr_1 * px, px);
      // Inline function 'kotlin.math.floor' call
      var x_1 = (b.ck_1 - x0) / px;
      var tmp$ret$3 = Math.floor(x_1);
      var c0 = numberToInt(tmp$ret$3) - 1 | 0;
      // Inline function 'kotlin.math.ceil' call
      var x_2 = (b.cr() - x0) / px;
      var tmp$ret$4 = Math.ceil(x_2);
      var c1 = numberToInt(tmp$ret$4);
      var inductionVariable_0 = c0;
      if (inductionVariable_0 <= c1)
        $l$loop_1: do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var t = new Rect(x0 + c * px, ty, tile.pq_1, tile.qq_1);
          if (t.ck_1 >= b.cr() || t.cr() <= b.ck_1)
            continue $l$loop_1;
          // Inline function 'kotlin.collections.mapNotNull' call
          var tmp0 = surface.ah_1;
          // Inline function 'kotlin.collections.mapNotNullTo' call
          var destination = ArrayList_init_$Create$();
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s = tmp0.e();
          while (_iterator__ex2g4s.f()) {
            var element = _iterator__ex2g4s.g();
            var tmp0_safe_receiver = t.fr(element);
            if (tmp0_safe_receiver == null)
              null;
            else {
              // Inline function 'kotlin.let' call
              destination.l(tmp0_safe_receiver);
            }
          }
          // Inline function 'kotlin.collections.flatMap' call
          // Inline function 'kotlin.collections.flatMapTo' call
          var destination_0 = ArrayList_init_$Create$();
          var _iterator__ex2g4s_0 = destination.e();
          while (_iterator__ex2g4s_0.f()) {
            var element_0 = _iterator__ex2g4s_0.g();
            var tmp0_0 = surface.bh_1;
            // Inline function 'kotlin.collections.fold' call
            var accumulator = listOf(element_0);
            var _iterator__ex2g4s_1 = tmp0_0.e();
            while (_iterator__ex2g4s_1.f()) {
              var element_1 = _iterator__ex2g4s_1.g();
              // Inline function 'kotlin.collections.flatMap' call
              var tmp0_1 = accumulator;
              // Inline function 'kotlin.collections.flatMapTo' call
              var destination_1 = ArrayList_init_$Create$();
              var _iterator__ex2g4s_2 = tmp0_1.e();
              while (_iterator__ex2g4s_2.f()) {
                var element_2 = _iterator__ex2g4s_2.g();
                var list = element_2.gr(element_1);
                addAll(destination_1, list);
              }
              accumulator = destination_1;
            }
            var list_0 = accumulator;
            addAll(destination_0, list_0);
          }
          var pieces = destination_0;
          if (pieces.m())
            continue $l$loop_1;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_3 = new LaidTile(t, this.as(pieces));
          out.l(element_3);
        }
         while (!(c === c1));
    }
     while (!(r === r1));
  return out;
};
protoOf(Planner).as = function (rects) {
  var list = toMutableList(rects);
  var changed = true;
  while (changed) {
    changed = false;
    var inductionVariable = 0;
    var last = list.h() - 1 | 0;
    if (inductionVariable <= last)
      loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        var last_0 = list.h() - 1 | 0;
        if (inductionVariable_0 <= last_0)
          $l$loop: do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (i === j)
              continue $l$loop;
            var a = list.n(i);
            var c = list.n(j);
            var tmp;
            var tmp_0;
            var tmp_1;
            // Inline function 'kotlin.math.abs' call
            var x = a.ck_1 - c.ck_1;
            if (Math.abs(x) < 1.0E-6) {
              // Inline function 'kotlin.math.abs' call
              var x_0 = a.ek_1 - c.ek_1;
              tmp_1 = Math.abs(x_0) < 1.0E-6;
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              // Inline function 'kotlin.math.abs' call
              var x_1 = a.dr() - c.dk_1;
              tmp_0 = Math.abs(x_1) < 1.0E-6;
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp = new Rect(a.ck_1, a.dk_1, a.ek_1, a.fk_1 + c.fk_1);
            } else {
              var tmp_2;
              var tmp_3;
              // Inline function 'kotlin.math.abs' call
              var x_2 = a.dk_1 - c.dk_1;
              if (Math.abs(x_2) < 1.0E-6) {
                // Inline function 'kotlin.math.abs' call
                var x_3 = a.fk_1 - c.fk_1;
                tmp_3 = Math.abs(x_3) < 1.0E-6;
              } else {
                tmp_3 = false;
              }
              if (tmp_3) {
                // Inline function 'kotlin.math.abs' call
                var x_4 = a.cr() - c.ck_1;
                tmp_2 = Math.abs(x_4) < 1.0E-6;
              } else {
                tmp_2 = false;
              }
              if (tmp_2) {
                tmp = new Rect(a.ck_1, a.dk_1, a.ek_1 + c.ek_1, a.fk_1);
              } else {
                tmp = null;
              }
            }
            var m = tmp;
            if (!(m == null)) {
              // Inline function 'kotlin.comparisons.maxOf' call
              var tmp$ret$6 = Math.max(i, j);
              list.z1(tmp$ret$6);
              // Inline function 'kotlin.comparisons.minOf' call
              var tmp$ret$7 = Math.min(i, j);
              list.z1(tmp$ret$7);
              // Inline function 'kotlin.collections.plusAssign' call
              list.l(m);
              changed = true;
              break loop;
            }
          }
           while (inductionVariable_0 <= last_0);
      }
       while (inductionVariable <= last);
  }
  return list;
};
var Planner_instance;
function Planner_getInstance() {
  return Planner_instance;
}
//region block: post-declaration
protoOf(InternalHashMap).p3 = containsAllEntries;
protoOf($serializer).hc = typeParametersSerializers;
protoOf($serializer_0).hc = typeParametersSerializers;
protoOf($serializer_1).hc = typeParametersSerializers;
protoOf($serializer_2).hc = typeParametersSerializers;
protoOf($serializer_3).hc = typeParametersSerializers;
protoOf($serializer_4).hc = typeParametersSerializers;
//endregion
//region block: init
Companion_instance = new Companion();
Unit_instance = new Unit();
_stableSortingIsSupported = null;
Companion_instance_2 = new Companion_2();
Companion_instance_3 = new Companion_3();
Companion_instance_4 = new Companion_4();
Companion_instance_5 = new Companion_5();
EmptyIterator_instance = new EmptyIterator();
Companion_instance_8 = new Companion_8();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
LinearOptimizer_instance = new LinearOptimizer();
Companion_instance_11 = new Companion_11();
EdgeBanding_instance = new EdgeBanding();
PanelOptimizer_instance = new PanelOptimizer();
Shapes_instance = new Shapes();
FrameCalculator_instance = new FrameCalculator();
Companion_instance_12 = new Companion_12();
Companion_instance_14 = new Companion_14();
Companion_instance_16 = new Companion_16();
Companion_instance_23 = new Companion_23();
Estimator_instance = new Estimator();
Companion_instance_24 = new Companion_24();
Companion_instance_25 = new Companion_25();
Planner_instance = new Planner();
//endregion
//region block: exports
export {
  planPanels as planPanels,
  planBars as planBars,
  planTiles as planTiles,
  frameSystems as frameSystems,
  planFrame as planFrame,
};
//endregion

//# sourceMappingURL=0x-web.mjs.map
