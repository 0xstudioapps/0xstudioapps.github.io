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
initMetadataForClass(asIterable$$inlined$Iterable$1);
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
initMetadataForObject(Letter, 'Letter');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [Collection, KtList]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [Collection, KtSet]);
initMetadataForCompanion(Companion_1);
initMetadataForInterface(RandomAccess, 'RandomAccess');
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [Collection, KtList, RandomAccess]);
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
      tmp = m.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = m.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.f6(entry);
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
initMetadataForInterface(Continuation, 'Continuation');
initMetadataForClass(InterceptedCoroutine, 'InterceptedCoroutine', VOID, VOID, [Continuation]);
initMetadataForClass(CoroutineImpl, 'CoroutineImpl', VOID, InterceptedCoroutine, [Continuation]);
initMetadataForObject(CompletedContinuation, 'CompletedContinuation', VOID, VOID, [Continuation]);
initMetadataForClass(createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1, VOID, VOID, CoroutineImpl);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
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
initMetadataForCompanion(Companion_3);
initMetadataForClass(Regex, 'Regex');
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(AbstractIterator, 'AbstractIterator');
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
initMetadataForCompanion(Companion_4);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
initMetadataForClass(AbstractMap$keys$1$iterator$1);
initMetadataForClass(AbstractMap$values$1$iterator$1);
initMetadataForCompanion(Companion_5);
initMetadataForClass(AbstractSet, 'AbstractSet', VOID, AbstractCollection, [KtSet]);
initMetadataForClass(AbstractMap$keys$1, VOID, VOID, AbstractSet);
initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
initMetadataForCompanion(Companion_6);
initMetadataForCompanion(Companion_7);
initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque_init_$Create$, AbstractMutableList);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForClass(IndexedValue, 'IndexedValue');
initMetadataForClass(IndexingIterable, 'IndexingIterable');
initMetadataForClass(IndexingIterator, 'IndexingIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(SequenceScope, 'SequenceScope', VOID, VOID, VOID, [1]);
initMetadataForClass(SequenceBuilderIterator, 'SequenceBuilderIterator', SequenceBuilderIterator, SequenceScope, [Continuation], [1]);
initMetadataForClass(FilteringSequence$iterator$1);
initMetadataForClass(FilteringSequence, 'FilteringSequence');
initMetadataForClass(TransformingSequence$iterator$1);
initMetadataForClass(TransformingSequence, 'TransformingSequence');
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForClass(RingBuffer$iterator$1, VOID, VOID, AbstractIterator);
initMetadataForClass(RingBuffer, 'RingBuffer', VOID, AbstractList, [RandomAccess]);
initMetadataForLambda(windowedIterator$slambda, CoroutineImpl, VOID, [1]);
initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
initMetadataForObject(Key, 'Key');
function releaseInterceptedContinuation(continuation) {
}
initMetadataForInterface(ContinuationInterceptor, 'ContinuationInterceptor');
initMetadataForObject(EmptyCoroutineContext, 'EmptyCoroutineContext');
initMetadataForClass(CoroutineSingletons, 'CoroutineSingletons', VOID, Enum);
initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
initMetadataForClass(Random, 'Random');
initMetadataForObject(Default, 'Default', VOID, Random);
initMetadataForCompanion(Companion_8);
initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
initMetadataForCompanion(Companion_9);
initMetadataForClass(IntProgression, 'IntProgression');
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_10);
initMetadataForObject(State, 'State');
initMetadataForClass(LinesIterator, 'LinesIterator');
initMetadataForClass(DelimitedRangesSequence$iterator$1);
initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
initMetadataForClass(lineSequence$$inlined$Sequence$1);
initMetadataForClass(LazyThreadSafetyMode, 'LazyThreadSafetyMode', VOID, Enum);
initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
initMetadataForCompanion(Companion_11);
initMetadataForClass(Failure, 'Failure');
initMetadataForClass(NotImplementedError, 'NotImplementedError', NotImplementedError, Error_0);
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
initMetadataForCompanion(Companion_12);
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
initMetadataForCompanion(Companion_13);
initMetadataForClass(Edges, 'Edges', Edges);
initMetadataForClass(SheetStock, 'SheetStock');
initMetadataForClass(PanelPart, 'PanelPart');
initMetadataForCompanion(Companion_14);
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
initMetadataForClass(PlanStock, 'PlanStock', VOID, Enum);
initMetadataForClass(PlanKind, 'PlanKind', VOID, Enum);
initMetadataForClass(PlanStyle, 'PlanStyle', VOID, Enum);
initMetadataForClass(PlanBoard, 'PlanBoard', VOID, Enum);
initMetadataForClass(PlanInput, 'PlanInput');
initMetadataForClass(PlanValues, 'PlanValues');
initMetadataForClass(Point3, 'Point3');
initMetadataForClass(PlanFace, 'PlanFace');
initMetadataForClass(PlanShape, 'PlanShape');
initMetadataForClass(PlanBox, 'PlanBox');
initMetadataForClass(PlanPart, 'PlanPart');
initMetadataForClass(RollPiece, 'RollPiece');
initMetadataForClass(RollLayout, 'RollLayout');
initMetadataForClass(PlanModel, 'PlanModel');
initMetadataForClass(PlanDesign, 'PlanDesign');
initMetadataForClass(PlanMaker, 'PlanMaker', PlanMaker);
initMetadataForObject(PlanMath, 'PlanMath');
initMetadataForCompanion(Companion_15);
initMetadataForClass(Formula, 'Formula');
initMetadataForClass(PlanScope, 'PlanScope');
initMetadataForClass(Loop, 'Loop');
initMetadataForClass(BoxLine, 'BoxLine');
initMetadataForClass(ShapeLine, 'ShapeLine');
initMetadataForClass(sam$kotlin_Comparator$0_11, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForCompanion(Companion_16);
initMetadataForClass(PlanRecipe, 'PlanRecipe');
initMetadataForClass(CutLine, 'CutLine');
initMetadataForClass(GlassLine, 'GlassLine');
initMetadataForClass(AccessoryLine, 'AccessoryLine');
initMetadataForClass(Kind, 'Kind', VOID, Enum);
initMetadataForClass(OpeningProblem, 'OpeningProblem');
initMetadataForClass(CutList, 'CutList');
initMetadataForObject(FrameCalculator, 'FrameCalculator');
initMetadataForCompanion(Companion_17);
initMetadataForObject($serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Formula_0, 'Formula', Formula_0, VOID, VOID, VOID, VOID, {0: $serializer_getInstance});
initMetadataForCompanion(Companion_18);
initMetadataForClass(Cut_0, 'Cut', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_18});
initMetadataForCompanion(Companion_19);
initMetadataForObject($serializer_0, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Profile, 'Profile', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_0});
initMetadataForCompanion(Companion_20);
initMetadataForObject($serializer_1, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(PieceRule, 'PieceRule', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_1});
initMetadataForCompanion(Companion_21);
initMetadataForObject($serializer_2, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(GlassRule, 'GlassRule', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_2});
initMetadataForCompanion(Companion_22);
initMetadataForClass(AccessoryUnit, 'AccessoryUnit', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_22});
initMetadataForCompanion(Companion_23);
initMetadataForObject($serializer_3, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(AccessoryRule, 'AccessoryRule', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_3});
initMetadataForCompanion(Companion_24);
initMetadataForObject($serializer_4, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(WindowType, 'WindowType', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_4});
initMetadataForCompanion(Companion_25);
initMetadataForClass(FrameSystem, 'FrameSystem');
initMetadataForCompanion(Companion_26);
initMetadataForClass(Caution, 'Caution', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_26});
initMetadataForCompanion(Companion_27);
initMetadataForClass(Material, 'Material', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_27});
initMetadataForCompanion(Companion_28);
initMetadataForClass(Opening, 'Opening');
initMetadataForObject(Presets, 'Presets');
initMetadataForClass(Materials, 'Materials', Materials);
initMetadataForClass(CutGroup, 'CutGroup');
initMetadataForClass(Estimate, 'Estimate');
initMetadataForClass(sam$kotlin_Comparator$0_12, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_13, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Estimator$tilesForCuts$Need, 'Need');
initMetadataForObject(Estimator, 'Estimator');
initMetadataForCompanion(Companion_29);
initMetadataForClass(Rect, 'Rect');
initMetadataForClass(Tile, 'Tile');
initMetadataForClass(Pattern, 'Pattern', VOID, Enum);
initMetadataForClass(Start, 'Start', VOID, Enum);
initMetadataForCompanion(Companion_30);
initMetadataForClass(Surface, 'Surface');
initMetadataForClass(LayoutSettings, 'LayoutSettings', LayoutSettings);
initMetadataForClass(LaidTile, 'LaidTile');
initMetadataForClass(Layout, 'Layout');
initMetadataForClass(Edge, 'Edge');
initMetadataForClass(sam$kotlin_Comparator$0_14, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_15, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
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
function toSet(_this__u8e3s4) {
  switch (_this__u8e3s4.length) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4[0]);
    default:
      return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.length)));
  }
}
function toCollection(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var item = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    destination.e(item);
  }
  return destination;
}
function single(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.length) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('Array is empty.');
    case 1:
      tmp = _this__u8e3s4[0];
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
  }
  return tmp;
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
  buffer.f(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.f(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.f(truncated);
  }
  buffer.f(postfix);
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
  buffer.f(prefix);
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.f(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.f(truncated);
  }
  buffer.f(postfix);
  return buffer;
}
function toHashSet(_this__u8e3s4) {
  return toCollection_0(_this__u8e3s4, HashSet_init_$Create$_0(mapCapacity(collectionSizeOrDefault(_this__u8e3s4, 12))));
}
function toBooleanArray(_this__u8e3s4) {
  var result = booleanArray(_this__u8e3s4.j());
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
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
    if (n >= _this__u8e3s4.j())
      return toList_0(_this__u8e3s4);
    if (n === 1)
      return listOf(first_0(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    list.e(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function first(_this__u8e3s4) {
  if (_this__u8e3s4.n())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.o(0);
}
function distinct(_this__u8e3s4) {
  return toList_0(toMutableSet(_this__u8e3s4));
}
function toMutableList(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function firstOrNull(_this__u8e3s4) {
  return _this__u8e3s4.n() ? null : _this__u8e3s4.o(0);
}
function getOrNull_0(_this__u8e3s4, index) {
  return (0 <= index ? index < _this__u8e3s4.j() : false) ? _this__u8e3s4.o(index) : null;
}
function toSet_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.j()) {
      case 0:
        tmp = emptySet();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.o(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = setOf(tmp_0);
        break;
      default:
        tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.j())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
}
function withIndex_0(_this__u8e3s4) {
  return new IndexingIterable(withIndex$lambda_0(_this__u8e3s4));
}
function drop(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return toList_0(_this__u8e3s4);
  var list;
  if (isInterface(_this__u8e3s4, Collection)) {
    var resultSize = _this__u8e3s4.j() - n | 0;
    if (resultSize <= 0)
      return emptyList();
    if (resultSize === 1)
      return listOf(last_0(_this__u8e3s4));
    list = ArrayList_init_$Create$_0(resultSize);
    if (isInterface(_this__u8e3s4, KtList)) {
      if (isInterface(_this__u8e3s4, RandomAccess)) {
        var inductionVariable = n;
        var last = _this__u8e3s4.j();
        if (inductionVariable < last)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            list.e(_this__u8e3s4.o(index));
          }
           while (inductionVariable < last);
      } else {
        // Inline function 'kotlin.collections.iterator' call
        var _iterator__ex2g4s = _this__u8e3s4.p(n);
        while (_iterator__ex2g4s.h()) {
          var item = _iterator__ex2g4s.i();
          list.e(item);
        }
      }
      return list;
    }
  } else {
    list = ArrayList_init_$Create$();
  }
  var count = 0;
  var _iterator__ex2g4s_0 = _this__u8e3s4.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    if (count >= n)
      list.e(item_0);
    else {
      count = count + 1 | 0;
    }
  }
  return optimizeReadOnlyList(list);
}
function last(_this__u8e3s4) {
  if (_this__u8e3s4.n())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.o(get_lastIndex_0(_this__u8e3s4));
}
function toList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.j()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.o(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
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
function asSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function sorted(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.j() <= 1)
      return toList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sort(this_0);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_0(_this__u8e3s4);
  sort_0(this_1);
  return this_1;
}
function plus(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection)) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + elements.j() | 0);
    result.q(_this__u8e3s4);
    result.q(elements);
    return result;
  } else {
    var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
    addAll(result_0, elements);
    return result_0;
  }
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.j() <= 1)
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
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    sum = sum + element | 0;
  }
  return sum;
}
function random(_this__u8e3s4, random) {
  if (_this__u8e3s4.n())
    throw NoSuchElementException_init_$Create$_0('Collection is empty.');
  return elementAt(_this__u8e3s4, random.r(_this__u8e3s4.j()));
}
function min(_this__u8e3s4) {
  var iterator = _this__u8e3s4.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var min = iterator.i();
  while (iterator.h()) {
    var e = iterator.i();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = min;
    min = Math.min(a, e);
  }
  return min;
}
function plus_0(_this__u8e3s4, element) {
  var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + 1 | 0);
  result.q(_this__u8e3s4);
  result.e(element);
  return result;
}
function max(_this__u8e3s4) {
  var iterator = _this__u8e3s4.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var max = iterator.i();
  while (iterator.h()) {
    var e = iterator.i();
    // Inline function 'kotlin.comparisons.maxOf' call
    var a = max;
    max = Math.max(a, e);
  }
  return max;
}
function chunked(_this__u8e3s4, size) {
  return windowed(_this__u8e3s4, size, size, true);
}
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    destination.e(item);
  }
  return destination;
}
function first_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.i();
  }
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
}
function last_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return last(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var last_0 = iterator.i();
    while (iterator.h())
      last_0 = iterator.i();
    return last_0;
  }
}
function toMutableList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function elementAt(_this__u8e3s4, index) {
  if (isInterface(_this__u8e3s4, KtList))
    return _this__u8e3s4.o(index);
  return elementAtOrElse(_this__u8e3s4, index, elementAt$lambda(index));
}
function windowed(_this__u8e3s4, size, step, partialWindows) {
  step = step === VOID ? 1 : step;
  partialWindows = partialWindows === VOID ? false : partialWindows;
  checkWindowSizeStep(size, step);
  var tmp;
  if (isInterface(_this__u8e3s4, RandomAccess)) {
    tmp = isInterface(_this__u8e3s4, KtList);
  } else {
    tmp = false;
  }
  if (tmp) {
    var thisSize = _this__u8e3s4.j();
    var resultCapacity = (thisSize / step | 0) + ((thisSize % step | 0) === 0 ? 0 : 1) | 0;
    var result = ArrayList_init_$Create$_0(resultCapacity);
    var index = 0;
    $l$loop: while (0 <= index ? index < thisSize : false) {
      var windowSize = coerceAtMost(size, thisSize - index | 0);
      if (windowSize < size && !partialWindows)
        break $l$loop;
      // Inline function 'kotlin.collections.List' call
      // Inline function 'kotlin.collections.MutableList' call
      var list = ArrayList_init_$Create$_0(windowSize);
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < windowSize)
        do {
          var index_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$4 = _this__u8e3s4.o(index_0 + index | 0);
          list.e(tmp$ret$4);
        }
         while (inductionVariable < windowSize);
      result.e(list);
      index = index + step | 0;
    }
    return result;
  }
  var result_0 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = windowedIterator(_this__u8e3s4.g(), size, step, partialWindows, false);
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    result_0.e(element);
  }
  return result_0;
}
function elementAtOrElse(_this__u8e3s4, index, defaultValue) {
  if (isInterface(_this__u8e3s4, KtList)) {
    // Inline function 'kotlin.collections.getOrElse' call
    return (0 <= index ? index < _this__u8e3s4.j() : false) ? _this__u8e3s4.o(index) : defaultValue(index);
  }
  if (index < 0)
    return defaultValue(index);
  var iterator = _this__u8e3s4.g();
  var count = 0;
  while (iterator.h()) {
    var element = iterator.i();
    var _unary__edvuaz = count;
    count = _unary__edvuaz + 1 | 0;
    if (index === _unary__edvuaz)
      return element;
  }
  return defaultValue(index);
}
function single_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return single_1(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var single = iterator.i();
    if (iterator.h())
      throw IllegalArgumentException_init_$Create$_0('Collection has more than one element.');
    return single;
  }
}
function single_1(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.j()) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    case 1:
      tmp = _this__u8e3s4.o(0);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('List has more than one element.');
  }
  return tmp;
}
function withIndex$lambda_0($this_withIndex) {
  return function () {
    return $this_withIndex.g();
  };
}
function asSequence$$inlined$Sequence$1($this_asSequence) {
  this.s_1 = $this_asSequence;
}
protoOf(asSequence$$inlined$Sequence$1).g = function () {
  return this.s_1.g();
};
function elementAt$lambda($index) {
  return function (it) {
    throw IndexOutOfBoundsException_init_$Create$_0("Collection doesn't contain element at index " + $index + '.');
  };
}
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_9().t_1;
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
function downTo(_this__u8e3s4, to) {
  return Companion_instance_10.u(_this__u8e3s4, to, -1);
}
function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function toList_1(_this__u8e3s4) {
  var it = _this__u8e3s4.g();
  if (!it.h())
    return emptyList();
  var element = it.i();
  if (!it.h())
    return listOf(element);
  var dst = ArrayList_init_$Create$();
  dst.e(element);
  while (it.h()) {
    dst.e(it.i());
  }
  return dst;
}
function filter(_this__u8e3s4, predicate) {
  return new FilteringSequence(_this__u8e3s4, true, predicate);
}
function map(_this__u8e3s4, transform) {
  return new TransformingSequence(_this__u8e3s4, transform);
}
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
}
function sortedWith_0(_this__u8e3s4, comparator) {
  return new sortedWith$1(_this__u8e3s4, comparator);
}
function toMutableList_1(_this__u8e3s4) {
  return toCollection_1(_this__u8e3s4, ArrayList_init_$Create$());
}
function toCollection_1(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    destination.e(item);
  }
  return destination;
}
function asIterable$$inlined$Iterable$1($this_asIterable) {
  this.v_1 = $this_asIterable;
}
protoOf(asIterable$$inlined$Iterable$1).g = function () {
  return this.v_1.g();
};
function sortedWith$1($this_sortedWith, $comparator) {
  this.w_1 = $this_sortedWith;
  this.x_1 = $comparator;
}
protoOf(sortedWith$1).g = function () {
  var sortedList = toMutableList_1(this.w_1);
  sortWith_0(sortedList, this.x_1);
  return sortedList.g();
};
function single_2(_this__u8e3s4) {
  var tmp;
  switch (charSequenceLength(_this__u8e3s4)) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('Char sequence is empty.');
    case 1:
      tmp = charSequenceGet(_this__u8e3s4, 0);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('Char sequence has more than one element.');
  }
  return tmp;
}
function drop_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring_0(_this__u8e3s4, coerceAtMost(n, _this__u8e3s4.length));
}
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
  this.i1_1 = name;
  this.j1_1 = ordinal;
}
protoOf(Enum).k1 = function (other) {
  return compareTo(this.j1_1, other.j1_1);
};
protoOf(Enum).d = function (other) {
  return this.k1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.i1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_0() {
  Companion_instance_0 = this;
  this.l1_1 = new Long(0, -2147483648);
  this.m1_1 = new Long(-1, 2147483647);
  this.n1_1 = 8;
  this.o1_1 = 64;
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
  this.p1_1 = low;
  this.q1_1 = high;
}
protoOf(Long).r1 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.r1(other instanceof Long ? other : THROW_CCE());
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
function charArrayOf(arr) {
  var tmp0 = 'CharArray';
  // Inline function 'withType' call
  var array = new Uint16Array(arr);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function arrayIterator$1($array) {
  this.u1_1 = $array;
  this.t1_1 = 0;
}
protoOf(arrayIterator$1).h = function () {
  return !(this.t1_1 === this.u1_1.length);
};
protoOf(arrayIterator$1).i = function () {
  var tmp;
  if (!(this.t1_1 === this.u1_1.length)) {
    var _unary__edvuaz = this.t1_1;
    this.t1_1 = _unary__edvuaz + 1 | 0;
    tmp = this.u1_1[_unary__edvuaz];
  } else {
    throw NoSuchElementException_init_$Create$_0('' + this.t1_1);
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
  return _this__u8e3s4.p1_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.q1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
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
  return _this__u8e3s4.q1_1 === other.q1_1 && _this__u8e3s4.p1_1 === other.p1_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.p1_1 ^ l.q1_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.q1_1 < 0;
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 >= 0 ? _this__u8e3s4.p1_1 : 4.294967296E9 + _this__u8e3s4.p1_1;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.q1_1 === 0 && _this__u8e3s4.p1_1 === 0;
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
  var a48 = _this__u8e3s4.q1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.q1_1 & 65535;
  var a16 = _this__u8e3s4.p1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.p1_1 & 65535;
  var b48 = other.q1_1 >>> 16 | 0;
  var b32 = other.q1_1 & 65535;
  var b16 = other.p1_1 >>> 16 | 0;
  var b00 = other.p1_1 & 65535;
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
  var a48 = _this__u8e3s4.q1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.q1_1 & 65535;
  var a16 = _this__u8e3s4.p1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.p1_1 & 65535;
  var b48 = other.q1_1 >>> 16 | 0;
  var b32 = other.q1_1 & 65535;
  var b16 = other.p1_1 >>> 16 | 0;
  var b00 = other.p1_1 & 65535;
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
  return (_this__u8e3s4.p1_1 & 1) === 1;
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.p1_1, ~_this__u8e3s4.q1_1);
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
      return new Long(_this__u8e3s4.p1_1 >>> numBits_0 | 0 | _this__u8e3s4.q1_1 << (32 - numBits_0 | 0), _this__u8e3s4.q1_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.q1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.q1_1 >= 0 ? 0 : -1);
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
      return new Long(_this__u8e3s4.p1_1 << numBits_0, _this__u8e3s4.q1_1 << numBits_0 | (_this__u8e3s4.p1_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.p1_1 << (numBits_0 - 32 | 0));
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
function charSequenceSubSequence(a, startIndex, endIndex) {
  var tmp;
  if (isString(a)) {
    tmp = substring(a, startIndex, endIndex);
  } else {
    tmp = a.c(startIndex, endIndex);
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
  return a.d(b);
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
function THROW_IAE(msg) {
  throw IllegalArgumentException_init_$Create$_0(msg);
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
function numberToDouble(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Number(a);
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
function sort(_this__u8e3s4) {
  if (_this__u8e3s4.length > 1) {
    sortArray(_this__u8e3s4);
  }
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function fill(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_4.w1(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function decodeVarLenBase64(base64, fromBase64, resultLength) {
  var result = new Int32Array(resultLength);
  var index = 0;
  var int = 0;
  var shift = 0;
  var inductionVariable = 0;
  var last = base64.length;
  while (inductionVariable < last) {
    var char = charCodeAt(base64, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'kotlin.code' call
    var sixBit = fromBase64[Char__toInt_impl_vasixd(char)];
    int = int | (sixBit & 31) << shift;
    if (sixBit < 32) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = int;
      int = 0;
      shift = 0;
    } else {
      shift = shift + 5 | 0;
    }
  }
  return result;
}
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().x1_1, ch);
  var diff = ch - Digit_getInstance().x1_1[index] | 0;
  return diff < 10 ? diff : -1;
}
function isDigitImpl(_this__u8e3s4) {
  return digitToIntImpl(_this__u8e3s4) >= 0;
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
  tmp.x1_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
}
var Digit_instance;
function Digit_getInstance() {
  if (Digit_instance == null)
    new Digit();
  return Digit_instance;
}
function isLetterImpl(_this__u8e3s4) {
  return !(getLetterType(_this__u8e3s4) === 0);
}
function getLetterType(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Letter_getInstance().y1_1, ch);
  var rangeStart = Letter_getInstance().y1_1[index];
  var rangeEnd = (rangeStart + Letter_getInstance().z1_1[index] | 0) - 1 | 0;
  var code = Letter_getInstance().a2_1[index];
  if (ch > rangeEnd) {
    return 0;
  }
  var lastTwoBits = code & 3;
  if (lastTwoBits === 0) {
    var shift = 2;
    var threshold = rangeStart;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 3;
        }
        shift = shift + 7 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 0;
        }
        shift = shift + 7 | 0;
      }
       while (inductionVariable <= 1);
    return 3;
  }
  if (code <= 7) {
    return lastTwoBits;
  }
  var distance = ch - rangeStart | 0;
  var shift_0 = code <= 31 ? distance % 2 | 0 : distance;
  return code >> imul_0(2, shift_0) & 3;
}
function Letter() {
  Letter_instance = this;
  var toBase64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var fromBase64 = new Int32Array(128);
  var inductionVariable = 0;
  var last = charSequenceLength(toBase64) - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_0 = charCodeAt(toBase64, i);
      fromBase64[Char__toInt_impl_vasixd(this_0)] = i;
    }
     while (inductionVariable <= last);
  var rangeStartDiff = 'hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD';
  var diff = decodeVarLenBase64(rangeStartDiff, fromBase64, 222);
  var start = new Int32Array(diff.length);
  var inductionVariable_0 = 0;
  var last_0 = diff.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (i_0 === 0) {
        start[i_0] = diff[i_0];
      } else {
        start[i_0] = start[i_0 - 1 | 0] + diff[i_0] | 0;
      }
    }
     while (inductionVariable_0 <= last_0);
  this.y1_1 = start;
  var rangeLength = 'aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL';
  this.z1_1 = decodeVarLenBase64(rangeLength, fromBase64, 222);
  var rangeCategory = 'GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB';
  this.a2_1 = decodeVarLenBase64(rangeCategory, fromBase64, 222);
}
var Letter_instance;
function Letter_getInstance() {
  if (Letter_instance == null)
    new Letter();
  return Letter_instance;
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
function terminateCollectionToArray(collectionSize, array) {
  return array;
}
function arrayOfNulls(reference, size) {
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(size);
}
function listOf(element) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = [element];
  return new ArrayList(tmp$ret$0);
}
function mapOf(pair) {
  return hashMapOf([pair]);
}
function setOf(element) {
  return hashSetOf([element]);
}
function mapCapacity(expectedSize) {
  return expectedSize;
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
function sort_0(_this__u8e3s4) {
  collectionsSort(_this__u8e3s4, naturalOrder());
}
function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
  Companion_instance_4.w1(startIndex, endIndex, source.length);
  var rangeSize = endIndex - startIndex | 0;
  Companion_instance_4.w1(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
  if (isView(destination) && isView(source)) {
    // Inline function 'kotlin.js.asDynamic' call
    var subrange = source.subarray(startIndex, endIndex);
    // Inline function 'kotlin.js.asDynamic' call
    destination.set(subrange, destinationOffset);
  } else {
    if (!(source === destination) || destinationOffset <= startIndex) {
      var inductionVariable = 0;
      if (inductionVariable < rangeSize)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          destination[destinationOffset + index | 0] = source[startIndex + index | 0];
        }
         while (inductionVariable < rangeSize);
    } else {
      var inductionVariable_0 = rangeSize - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
        }
         while (0 <= inductionVariable_0);
    }
  }
}
function collectionsSort(list, comparator) {
  if (list.j() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.b2(i, array[i]);
    }
     while (inductionVariable < last);
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).q = function (elements) {
  this.c2();
  var modified = false;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (this.e(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).c2 = function () {
};
function IteratorImpl($outer) {
  this.f2_1 = $outer;
  this.d2_1 = 0;
  this.e2_1 = -1;
}
protoOf(IteratorImpl).h = function () {
  return this.d2_1 < this.f2_1.j();
};
protoOf(IteratorImpl).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.d2_1;
  this.d2_1 = _unary__edvuaz + 1 | 0;
  tmp.e2_1 = _unary__edvuaz;
  return this.f2_1.o(this.e2_1);
};
protoOf(IteratorImpl).g2 = function () {
  // Inline function 'kotlin.check' call
  if (!!(this.e2_1 === -1)) {
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.f2_1.i2(this.e2_1);
  this.d2_1 = this.e2_1;
  this.e2_1 = -1;
};
function ListIteratorImpl($outer, index) {
  this.m2_1 = $outer;
  IteratorImpl.call(this, $outer);
  Companion_instance_4.n2(index, this.m2_1.j());
  this.d2_1 = index;
}
protoOf(ListIteratorImpl).o2 = function () {
  return this.d2_1 > 0;
};
protoOf(ListIteratorImpl).p2 = function () {
  return this.d2_1;
};
protoOf(ListIteratorImpl).q2 = function () {
  if (!this.o2())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  this.d2_1 = this.d2_1 - 1 | 0;
  tmp.e2_1 = this.d2_1;
  return this.m2_1.o(this.e2_1);
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.h2_1 = 0;
}
protoOf(AbstractMutableList).e = function (element) {
  this.c2();
  this.r2(this.j(), element);
  return true;
};
protoOf(AbstractMutableList).g = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).y = function (element) {
  return this.s2(element) >= 0;
};
protoOf(AbstractMutableList).s2 = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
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
protoOf(AbstractMutableList).p = function (index) {
  return new ListIteratorImpl(this, index);
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_4.t2(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_4.u2(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.x2_1 = null;
  this.y2_1 = null;
}
protoOf(AbstractMutableMap).z2 = function () {
  return new HashMapKeysDefault(this);
};
protoOf(AbstractMutableMap).a3 = function () {
  return new HashMapValuesDefault(this);
};
protoOf(AbstractMutableMap).f1 = function () {
  var tmp0_elvis_lhs = this.x2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.z2();
    this.x2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).g1 = function () {
  var tmp0_elvis_lhs = this.y2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.a3();
    this.y2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).c3 = function (key) {
  this.c2();
  var iter = this.h1().g();
  while (iter.h()) {
    var entry = iter.i();
    var k = entry.a1();
    if (equals(key, k)) {
      var value = entry.b1();
      iter.g2();
      return value;
    }
  }
  return null;
};
protoOf(AbstractMutableMap).c2 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_6.g3(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_6.h3(this);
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
function resetAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4[index] = null;
}
function Companion_1() {
  Companion_instance_1 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  this_0.m_1 = true;
  tmp.i3_1 = this_0;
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
  var previous = $this.j();
  // Inline function 'kotlin.js.asDynamic' call
  $this.l_1.length = $this.j() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_4.j3(index, $this.j());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_4.n2(index, $this.j());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_1();
  AbstractMutableList.call(this);
  this.l_1 = array;
  this.m_1 = false;
}
protoOf(ArrayList).j = function () {
  return this.l_1.length;
};
protoOf(ArrayList).o = function (index) {
  return this.l_1[rangeCheck(this, index)];
};
protoOf(ArrayList).b2 = function (index, element) {
  this.c2();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.l_1[index];
  this.l_1[index] = element;
  return this_0;
};
protoOf(ArrayList).e = function (element) {
  this.c2();
  // Inline function 'kotlin.js.asDynamic' call
  this.l_1.push(element);
  this.h2_1 = this.h2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).r2 = function (index, element) {
  this.c2();
  // Inline function 'kotlin.js.asDynamic' call
  this.l_1.splice(insertionRangeCheck(this, index), 0, element);
  this.h2_1 = this.h2_1 + 1 | 0;
};
protoOf(ArrayList).q = function (elements) {
  this.c2();
  if (elements.n())
    return false;
  var offset = increaseLength(this, elements.j());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    this.l_1[offset + index_0 | 0] = item;
  }
  this.h2_1 = this.h2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).i2 = function (index) {
  this.c2();
  rangeCheck(this, index);
  this.h2_1 = this.h2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_0(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.l_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.l_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).k3 = function () {
  this.c2();
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.l_1 = [];
  this.h2_1 = this.h2_1 + 1 | 0;
};
protoOf(ArrayList).s2 = function (element) {
  return indexOf(this.l_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.l_1);
};
protoOf(ArrayList).l3 = function () {
  return [].slice.call(this.l_1);
};
protoOf(ArrayList).toArray = function () {
  return this.l3();
};
protoOf(ArrayList).c2 = function () {
  if (this.m_1)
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
function sortArray(array) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArray$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), naturalOrder());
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
function sortArray$lambda(a, b) {
  return compareTo(a, b);
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.q3_1 = internalMap;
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
  HashMap_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function HashMap_init_$Create$_0(initialCapacity) {
  return HashMap_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_3(original, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(original), $this);
  return $this;
}
protoOf(HashMap).c1 = function (key) {
  return this.q3_1.s3(key);
};
protoOf(HashMap).d1 = function (value) {
  return this.q3_1.d1(value);
};
protoOf(HashMap).z2 = function () {
  return new HashMapKeys(this.q3_1);
};
protoOf(HashMap).a3 = function () {
  return new HashMapValues(this.q3_1);
};
protoOf(HashMap).h1 = function () {
  var tmp0_elvis_lhs = this.r3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.q3_1);
    this.r3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).e1 = function (key) {
  return this.q3_1.e1(key);
};
protoOf(HashMap).b3 = function (key, value) {
  return this.q3_1.b3(key, value);
};
protoOf(HashMap).c3 = function (key) {
  return this.q3_1.c3(key);
};
protoOf(HashMap).j = function () {
  return this.q3_1.j();
};
protoOf(HashMap).t3 = function (from) {
  return this.q3_1.t3(from);
};
function HashMap() {
  this.r3_1 = null;
}
function HashMapKeys(backing) {
  AbstractMutableSet.call(this);
  this.u3_1 = backing;
}
protoOf(HashMapKeys).j = function () {
  return this.u3_1.j();
};
protoOf(HashMapKeys).n = function () {
  return this.u3_1.j() === 0;
};
protoOf(HashMapKeys).y = function (element) {
  return this.u3_1.s3(element);
};
protoOf(HashMapKeys).e = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).q = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).g = function () {
  return this.u3_1.v3();
};
protoOf(HashMapKeys).c2 = function () {
  return this.u3_1.w3();
};
function HashMapValues(backing) {
  AbstractMutableCollection.call(this);
  this.x3_1 = backing;
}
protoOf(HashMapValues).j = function () {
  return this.x3_1.j();
};
protoOf(HashMapValues).n = function () {
  return this.x3_1.j() === 0;
};
protoOf(HashMapValues).y3 = function (element) {
  return this.x3_1.d1(element);
};
protoOf(HashMapValues).y = function (element) {
  if (!true)
    return false;
  return this.y3(element);
};
protoOf(HashMapValues).z3 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).e = function (element) {
  return this.z3(element);
};
protoOf(HashMapValues).a4 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).q = function (elements) {
  return this.a4(elements);
};
protoOf(HashMapValues).g = function () {
  return this.x3_1.b4();
};
protoOf(HashMapValues).c2 = function () {
  return this.x3_1.w3();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).g = function () {
  return this.d4_1.e4();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.d4_1 = backing;
}
protoOf(HashMapEntrySetBase).j = function () {
  return this.d4_1.j();
};
protoOf(HashMapEntrySetBase).n = function () {
  return this.d4_1.j() === 0;
};
protoOf(HashMapEntrySetBase).f4 = function (element) {
  return this.d4_1.h4(element);
};
protoOf(HashMapEntrySetBase).y = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.f4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).g4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).e = function (element) {
  return this.g4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).q = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).z = function (elements) {
  return this.d4_1.i4(elements);
};
protoOf(HashMapEntrySetBase).c2 = function () {
  return this.d4_1.w3();
};
function HashMapKeysDefault$iterator$1($entryIterator) {
  this.j4_1 = $entryIterator;
}
protoOf(HashMapKeysDefault$iterator$1).h = function () {
  return this.j4_1.h();
};
protoOf(HashMapKeysDefault$iterator$1).i = function () {
  return this.j4_1.i().a1();
};
protoOf(HashMapKeysDefault$iterator$1).g2 = function () {
  return this.j4_1.g2();
};
function HashMapKeysDefault(backingMap) {
  AbstractMutableSet.call(this);
  this.k4_1 = backingMap;
}
protoOf(HashMapKeysDefault).l4 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
};
protoOf(HashMapKeysDefault).e = function (element) {
  return this.l4(element);
};
protoOf(HashMapKeysDefault).s3 = function (element) {
  return this.k4_1.c1(element);
};
protoOf(HashMapKeysDefault).y = function (element) {
  if (!true)
    return false;
  return this.s3(element);
};
protoOf(HashMapKeysDefault).g = function () {
  var entryIterator = this.k4_1.h1().g();
  return new HashMapKeysDefault$iterator$1(entryIterator);
};
protoOf(HashMapKeysDefault).j = function () {
  return this.k4_1.j();
};
protoOf(HashMapKeysDefault).c2 = function () {
  return this.k4_1.c2();
};
function HashMapValuesDefault$iterator$1($entryIterator) {
  this.m4_1 = $entryIterator;
}
protoOf(HashMapValuesDefault$iterator$1).h = function () {
  return this.m4_1.h();
};
protoOf(HashMapValuesDefault$iterator$1).i = function () {
  return this.m4_1.i().b1();
};
protoOf(HashMapValuesDefault$iterator$1).g2 = function () {
  return this.m4_1.g2();
};
function HashMapValuesDefault(backingMap) {
  AbstractMutableCollection.call(this);
  this.n4_1 = backingMap;
}
protoOf(HashMapValuesDefault).z3 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
};
protoOf(HashMapValuesDefault).e = function (element) {
  return this.z3(element);
};
protoOf(HashMapValuesDefault).y3 = function (element) {
  return this.n4_1.d1(element);
};
protoOf(HashMapValuesDefault).y = function (element) {
  if (!true)
    return false;
  return this.y3(element);
};
protoOf(HashMapValuesDefault).g = function () {
  var entryIterator = this.n4_1.h1().g();
  return new HashMapValuesDefault$iterator$1(entryIterator);
};
protoOf(HashMapValuesDefault).j = function () {
  return this.n4_1.j();
};
protoOf(HashMapValuesDefault).c2 = function () {
  return this.n4_1.c2();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.o4_1 = map;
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
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.j()), $this);
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    $this.o4_1.b3(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).e = function (element) {
  return this.o4_1.b3(element, true) == null;
};
protoOf(HashSet).y = function (element) {
  return this.o4_1.s3(element);
};
protoOf(HashSet).n = function () {
  return this.o4_1.j() === 0;
};
protoOf(HashSet).g = function () {
  return this.o4_1.v3();
};
protoOf(HashSet).j = function () {
  return this.o4_1.j();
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
  if (!($this.z4_1.w4_1 === $this.b5_1))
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
function InternalHashMap_init_$Init$_1(original, $this) {
  InternalHashMap_init_$Init$_0(original.j(), $this);
  $this.t3(original);
  return $this;
}
function InternalHashMap_init_$Create$_1(original) {
  return InternalHashMap_init_$Init$_1(original, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_2(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.p4_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.s4_1.length;
}
function registerModification($this) {
  $this.w4_1 = $this.w4_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.u4_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.u4_1 | 0;
  var gaps = $this.u4_1 - $this.j() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_4.c5(_get_capacity__a9k9f3($this), minCapacity);
    $this.p4_1 = copyOfUninitializedElements($this.p4_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.q4_1;
    tmp.q4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.r4_1 = copyOf($this.r4_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_2, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.q4_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.q4_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.v4_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.q4_1;
  while (i < $this.u4_1) {
    var hash = $this.r4_1[i];
    if (hash >= 0) {
      $this.p4_1[j] = $this.p4_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.r4_1[j] = hash;
        $this.s4_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.p4_1, j, $this.u4_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.u4_1);
  }
  $this.u4_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.u4_1 > $this.x4_1) {
    compact($this, false);
  }
  $this.s4_1 = new Int32Array(newHashSize);
  $this.v4_1 = computeShift(Companion_instance_2, newHashSize);
  var i = 0;
  while (i < $this.u4_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.p4_1[i]);
  var probesLeft = $this.t4_1;
  while (true) {
    var index = $this.s4_1[hash_0];
    if (index === 0) {
      $this.s4_1[hash_0] = i + 1 | 0;
      $this.r4_1[i] = hash_0;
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
  var probesLeft = $this.t4_1;
  while (true) {
    var index = $this.s4_1[hash_0];
    if (index === 0)
      return -1;
    if (equals($this.p4_1[index - 1 | 0], key))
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
  var i = $this.u4_1;
  $l$loop: while (true) {
    i = i - 1 | 0;
    if (!(i >= 0)) {
      break $l$loop;
    }
    if ($this.r4_1[i] >= 0 && equals(ensureNotNull($this.q4_1)[i], value))
      return i;
  }
  return -1;
}
function addKey($this, key) {
  $this.w3();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost(imul_0($this.t4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.s4_1[hash_0];
      if (index === 0) {
        if ($this.u4_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.u4_1;
        $this.u4_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.p4_1[putIndex] = key;
        $this.r4_1[putIndex] = hash_0;
        $this.s4_1[hash_0] = putIndex + 1 | 0;
        $this.x4_1 = $this.x4_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.t4_1)
          $this.t4_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.p4_1[index - 1 | 0], key)) {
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
function removeEntryAt($this, index) {
  resetAt($this.p4_1, index);
  var tmp0_safe_receiver = $this.q4_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.r4_1[index]);
  $this.r4_1[index] = -1;
  $this.x4_1 = $this.x4_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  while (true) {
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    var index = $this.s4_1[hash_0];
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.t4_1) {
      $this.s4_1[hole] = 0;
      return Unit_instance;
    }
    if (index === 0) {
      $this.s4_1[hole] = 0;
      return Unit_instance;
    }
    var otherHash = hash($this, $this.p4_1[index - 1 | 0]);
    if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
      $this.s4_1[hole] = index;
      $this.r4_1[index - 1 | 0] = hole;
      hole = hash_0;
      probeDistance = 0;
    }
  }
}
function contentEquals_0($this, other) {
  return $this.x4_1 === other.j() && $this.i4(other.h1());
}
function putEntry($this, entry) {
  var index = addKey($this, entry.a1());
  var valuesArray = allocateValuesArray($this);
  if (index >= 0) {
    valuesArray[index] = entry.b1();
    return true;
  }
  var oldValue = valuesArray[(-index | 0) - 1 | 0];
  if (!equals(entry.b1(), oldValue)) {
    valuesArray[(-index | 0) - 1 | 0] = entry.b1();
    return true;
  }
  return false;
}
function putAllEntries($this, from) {
  if (from.n())
    return false;
  ensureExtraCapacity($this, from.j());
  var it = from.g();
  var updated = false;
  while (it.h()) {
    if (putEntry($this, it.i()))
      updated = true;
  }
  return updated;
}
function Companion_2() {
  this.d5_1 = -1640531527;
  this.e5_1 = 8;
  this.f5_1 = 2;
  this.g5_1 = -1;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  return Companion_instance_2;
}
function Itr(map) {
  this.h5_1 = map;
  this.i5_1 = 0;
  this.j5_1 = -1;
  this.k5_1 = this.h5_1.w4_1;
  this.l5();
}
protoOf(Itr).l5 = function () {
  while (this.i5_1 < this.h5_1.u4_1 && this.h5_1.r4_1[this.i5_1] < 0) {
    this.i5_1 = this.i5_1 + 1 | 0;
  }
};
protoOf(Itr).h = function () {
  return this.i5_1 < this.h5_1.u4_1;
};
protoOf(Itr).g2 = function () {
  this.m5();
  // Inline function 'kotlin.check' call
  if (!!(this.j5_1 === -1)) {
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.h5_1.w3();
  removeEntryAt(this.h5_1, this.j5_1);
  this.j5_1 = -1;
  this.k5_1 = this.h5_1.w4_1;
};
protoOf(Itr).m5 = function () {
  if (!(this.h5_1.w4_1 === this.k5_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).i = function () {
  this.m5();
  if (this.i5_1 >= this.h5_1.u4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.i5_1;
  this.i5_1 = _unary__edvuaz + 1 | 0;
  tmp.j5_1 = _unary__edvuaz;
  var result = this.h5_1.p4_1[this.j5_1];
  this.l5();
  return result;
};
function ValuesItr(map) {
  Itr.call(this, map);
}
protoOf(ValuesItr).i = function () {
  this.m5();
  if (this.i5_1 >= this.h5_1.u4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.i5_1;
  this.i5_1 = _unary__edvuaz + 1 | 0;
  tmp.j5_1 = _unary__edvuaz;
  var result = ensureNotNull(this.h5_1.q4_1)[this.j5_1];
  this.l5();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).i = function () {
  this.m5();
  if (this.i5_1 >= this.h5_1.u4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.i5_1;
  this.i5_1 = _unary__edvuaz + 1 | 0;
  tmp.j5_1 = _unary__edvuaz;
  var result = new EntryRef(this.h5_1, this.j5_1);
  this.l5();
  return result;
};
protoOf(EntriesItr).z5 = function () {
  if (this.i5_1 >= this.h5_1.u4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.i5_1;
  this.i5_1 = _unary__edvuaz + 1 | 0;
  tmp.j5_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.h5_1.p4_1[this.j5_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.h5_1.q4_1)[this.j5_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.l5();
  return result;
};
protoOf(EntriesItr).a6 = function (sb) {
  if (this.i5_1 >= this.h5_1.u4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.i5_1;
  this.i5_1 = _unary__edvuaz + 1 | 0;
  tmp.j5_1 = _unary__edvuaz;
  var key = this.h5_1.p4_1[this.j5_1];
  if (equals(key, this.h5_1))
    sb.d6('(this Map)');
  else
    sb.c6(key);
  sb.e6(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.h5_1.q4_1)[this.j5_1];
  if (equals(value, this.h5_1))
    sb.d6('(this Map)');
  else
    sb.c6(value);
  this.l5();
};
function EntryRef(map, index) {
  this.z4_1 = map;
  this.a5_1 = index;
  this.b5_1 = this.z4_1.w4_1;
}
protoOf(EntryRef).a1 = function () {
  checkForComodification(this);
  return this.z4_1.p4_1[this.a5_1];
};
protoOf(EntryRef).b1 = function () {
  checkForComodification(this);
  return ensureNotNull(this.z4_1.q4_1)[this.a5_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.a1(), this.a1());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.b1(), this.b1());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.a1();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.b1();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.a1()) + '=' + toString_0(this.b1());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.p4_1 = keysArray;
  this.q4_1 = valuesArray;
  this.r4_1 = presenceArray;
  this.s4_1 = hashArray;
  this.t4_1 = maxProbeDistance;
  this.u4_1 = length;
  this.v4_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
  this.w4_1 = 0;
  this.x4_1 = 0;
  this.y4_1 = false;
}
protoOf(InternalHashMap).j = function () {
  return this.x4_1;
};
protoOf(InternalHashMap).d1 = function (value) {
  return findValue(this, value) >= 0;
};
protoOf(InternalHashMap).e1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.q4_1)[index];
};
protoOf(InternalHashMap).s3 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).b3 = function (key, value) {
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
protoOf(InternalHashMap).t3 = function (from) {
  this.w3();
  putAllEntries(this, from.h1());
};
protoOf(InternalHashMap).c3 = function (key) {
  this.w3();
  var index = findKey(this, key);
  if (index < 0)
    return null;
  var oldValue = ensureNotNull(this.q4_1)[index];
  removeEntryAt(this, index);
  return oldValue;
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
  var it = this.e4();
  while (it.h()) {
    result = result + it.z5() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.x4_1, 3) | 0);
  sb.d6('{');
  var i = 0;
  var it = this.e4();
  while (it.h()) {
    if (i > 0) {
      sb.d6(', ');
    }
    it.a6(sb);
    i = i + 1 | 0;
  }
  sb.d6('}');
  return sb.toString();
};
protoOf(InternalHashMap).w3 = function () {
  if (this.y4_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).h4 = function (entry) {
  var index = findKey(this, entry.a1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.q4_1)[index], entry.b1());
};
protoOf(InternalHashMap).f6 = function (entry) {
  return this.h4(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).v3 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).b4 = function () {
  return new ValuesItr(this);
};
protoOf(InternalHashMap).e4 = function () {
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
function LinkedHashMap_init_$Init$_1(original, $this) {
  HashMap_init_$Init$_3(original, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_1(original) {
  return LinkedHashMap_init_$Init$_1(original, objectCreate(protoOf(LinkedHashMap)));
}
protoOf(LinkedHashMap).c2 = function () {
  return this.q3_1.w3();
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
function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
  LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function LinkedHashSet_init_$Create$_1(initialCapacity) {
  return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).c2 = function () {
  return this.o4_1.w3();
};
function LinkedHashSet() {
}
function RandomAccess() {
}
function CoroutineImpl(resultContinuation) {
  InterceptedCoroutine.call(this);
  this.o6_1 = resultContinuation;
  this.p6_1 = 0;
  this.q6_1 = 0;
  this.r6_1 = null;
  this.s6_1 = null;
  this.t6_1 = null;
  var tmp = this;
  var tmp0_safe_receiver = this.o6_1;
  tmp.u6_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.v6();
}
protoOf(CoroutineImpl).v6 = function () {
  return ensureNotNull(this.u6_1);
};
protoOf(CoroutineImpl).w6 = function (result) {
  var current = this;
  // Inline function 'kotlin.Result.getOrNull' call
  var currentResult = _Result___get_isFailure__impl__jpiriv(result) ? null : _Result___get_value__impl__bjfvqg(result);
  var currentException = Result__exceptionOrNull_impl_p6xea9(result);
  while (true) {
    // Inline function 'kotlin.with' call
    var $this$with = current;
    if (currentException == null) {
      $this$with.r6_1 = currentResult;
    } else {
      $this$with.p6_1 = $this$with.q6_1;
      $this$with.s6_1 = currentException;
    }
    try {
      var outcome = $this$with.x6();
      if (outcome === get_COROUTINE_SUSPENDED())
        return Unit_instance;
      currentResult = outcome;
      currentException = null;
    } catch ($p) {
      var exception = $p;
      currentResult = null;
      // Inline function 'kotlin.js.unsafeCast' call
      currentException = exception;
    }
    $this$with.z6();
    var completion = ensureNotNull($this$with.o6_1);
    if (completion instanceof CoroutineImpl) {
      current = completion;
    } else {
      if (!(currentException == null)) {
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Companion.failure' call
        var exception_0 = currentException;
        var tmp$ret$5 = _Result___init__impl__xyqfz8(createFailure(exception_0));
        completion.a7(tmp$ret$5);
      } else {
        // Inline function 'kotlin.coroutines.resume' call
        // Inline function 'kotlin.Companion.success' call
        var value = currentResult;
        var tmp$ret$7 = _Result___init__impl__xyqfz8(value);
        completion.a7(tmp$ret$7);
      }
      return Unit_instance;
    }
  }
};
protoOf(CoroutineImpl).a7 = function (result) {
  return this.w6(result);
};
function CompletedContinuation() {
}
protoOf(CompletedContinuation).v6 = function () {
  // Inline function 'kotlin.error' call
  var message = 'This continuation is already complete';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
};
protoOf(CompletedContinuation).w6 = function (result) {
  // Inline function 'kotlin.error' call
  var message = 'This continuation is already complete';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
};
protoOf(CompletedContinuation).a7 = function (result) {
  return this.w6(result);
};
protoOf(CompletedContinuation).toString = function () {
  return 'This continuation is already complete';
};
var CompletedContinuation_instance;
function CompletedContinuation_getInstance() {
  return CompletedContinuation_instance;
}
function InterceptedCoroutine() {
  this.y6_1 = null;
}
protoOf(InterceptedCoroutine).z6 = function () {
  var intercepted = this.y6_1;
  if (!(intercepted == null) && !(intercepted === this)) {
    ensureNotNull(this.v6().b7(Key_instance)).c7(intercepted);
  }
  this.y6_1 = CompletedContinuation_instance;
};
function createCoroutineUnintercepted(_this__u8e3s4, receiver, completion) {
  // Inline function 'kotlin.coroutines.intrinsics.createCoroutineFromSuspendFunction' call
  return new createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1(completion, _this__u8e3s4, receiver, completion);
}
function invokeSuspendSuperTypeWithReceiver(_this__u8e3s4, receiver, completion) {
  throw new NotImplementedError('It is intrinsic method');
}
function createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1($completion, $this_createCoroutineUnintercepted, $receiver, $completion$1) {
  this.l7_1 = $this_createCoroutineUnintercepted;
  this.m7_1 = $receiver;
  this.n7_1 = $completion$1;
  CoroutineImpl.call(this, isInterface($completion, Continuation) ? $completion : THROW_CCE());
}
protoOf(createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1).x6 = function () {
  if (this.s6_1 != null)
    throw this.s6_1;
  // Inline function 'kotlin.js.asDynamic' call
  var a = this.l7_1;
  return typeof a === 'function' ? a(this.m7_1, this.n7_1) : this.l7_1.o7(this.m7_1, this.n7_1);
};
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
function Error_init_$Init$($this) {
  extendThrowable($this);
  Error_0.call($this);
  return $this;
}
function Error_init_$Create$() {
  var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
  captureStack(tmp, Error_init_$Create$);
  return tmp;
}
function Error_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Error_0.call($this);
  return $this;
}
function Error_0() {
  captureStack(this, Error_0);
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
  this.s7_1 = jClass;
  this.t7_1 = givenSimpleName;
  this.u7_1 = isInstanceFunction;
}
protoOf(PrimitiveKClassImpl).v7 = function () {
  return this.s7_1;
};
protoOf(PrimitiveKClassImpl).equals = function (other) {
  if (!(other instanceof PrimitiveKClassImpl))
    return false;
  return protoOf(KClassImpl).equals.call(this, other) && this.t7_1 === other.t7_1;
};
protoOf(PrimitiveKClassImpl).r7 = function () {
  return this.t7_1;
};
function KClassImpl() {
}
protoOf(KClassImpl).equals = function (other) {
  var tmp;
  if (other instanceof NothingKClassImpl) {
    tmp = false;
  } else {
    if (other instanceof KClassImpl) {
      tmp = equals(this.v7(), other.v7());
    } else {
      tmp = false;
    }
  }
  return tmp;
};
protoOf(KClassImpl).hashCode = function () {
  var tmp0_safe_receiver = this.r7();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
};
protoOf(KClassImpl).toString = function () {
  return 'class ' + this.r7();
};
function NothingKClassImpl() {
  NothingKClassImpl_instance = this;
  KClassImpl.call(this);
  this.w7_1 = 'Nothing';
}
protoOf(NothingKClassImpl).r7 = function () {
  return this.w7_1;
};
protoOf(NothingKClassImpl).v7 = function () {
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
  this.x7_1 = jClass;
  var tmp = this;
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_safe_receiver = this.x7_1.$metadata$;
  // Inline function 'kotlin.js.unsafeCast' call
  tmp.y7_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.simpleName;
}
protoOf(SimpleKClassImpl).v7 = function () {
  return this.x7_1;
};
protoOf(SimpleKClassImpl).r7 = function () {
  return this.y7_1;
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
protoOf(PrimitiveClasses).z7 = function () {
  return this.anyClass;
};
protoOf(PrimitiveClasses).a8 = function () {
  return this.numberClass;
};
protoOf(PrimitiveClasses).b8 = function () {
  return this.nothingClass;
};
protoOf(PrimitiveClasses).c8 = function () {
  return this.booleanClass;
};
protoOf(PrimitiveClasses).d8 = function () {
  return this.byteClass;
};
protoOf(PrimitiveClasses).e8 = function () {
  return this.shortClass;
};
protoOf(PrimitiveClasses).f8 = function () {
  return this.intClass;
};
protoOf(PrimitiveClasses).g8 = function () {
  return this.longClass;
};
protoOf(PrimitiveClasses).h8 = function () {
  return this.floatClass;
};
protoOf(PrimitiveClasses).i8 = function () {
  return this.doubleClass;
};
protoOf(PrimitiveClasses).j8 = function () {
  return this.arrayClass;
};
protoOf(PrimitiveClasses).k8 = function () {
  return this.stringClass;
};
protoOf(PrimitiveClasses).l8 = function () {
  return this.throwableClass;
};
protoOf(PrimitiveClasses).m8 = function () {
  return this.booleanArrayClass;
};
protoOf(PrimitiveClasses).n8 = function () {
  return this.charArrayClass;
};
protoOf(PrimitiveClasses).o8 = function () {
  return this.byteArrayClass;
};
protoOf(PrimitiveClasses).p8 = function () {
  return this.shortArrayClass;
};
protoOf(PrimitiveClasses).q8 = function () {
  return this.intArrayClass;
};
protoOf(PrimitiveClasses).r8 = function () {
  return this.floatArrayClass;
};
protoOf(PrimitiveClasses).s8 = function () {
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
function reset(_this__u8e3s4) {
  _this__u8e3s4.lastIndex = 0;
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
  this.b6_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.b6_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.b6_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  return substring(this.b6_1, startIndex, endIndex);
};
protoOf(StringBuilder).e6 = function (value) {
  this.b6_1 = this.b6_1 + toString(value);
  return this;
};
protoOf(StringBuilder).f = function (value) {
  this.b6_1 = this.b6_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).c6 = function (value) {
  this.b6_1 = this.b6_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).d6 = function (value) {
  var tmp = this;
  var tmp_0 = this.b6_1;
  tmp.b6_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.b6_1;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
}
function isLetterOrDigit(_this__u8e3s4) {
  if ((_Char___init__impl__6a9atx(97) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(122) : false) || (_Char___init__impl__6a9atx(65) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(90) : false) || (_Char___init__impl__6a9atx(48) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57) : false)) {
    return true;
  }
  if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
    return false;
  }
  return isDigitImpl(_this__u8e3s4) || isLetterImpl(_this__u8e3s4);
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
function toDoubleOrNull(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.takeIf' call
  var this_0 = +_this__u8e3s4;
  var tmp;
  if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
}
function toDouble(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.also' call
  var this_0 = +_this__u8e3s4;
  if (isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4))) {
    numberFormatError(_this__u8e3s4);
  }
  return this_0;
}
function digitOf(char, radix) {
  // Inline function 'kotlin.let' call
  var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
  return it >= radix ? -1 : it;
}
function isNaN_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  switch (_this__u8e3s4.toLowerCase()) {
    case 'nan':
    case '+nan':
    case '-nan':
      return true;
    default:
      return false;
  }
}
function Regex_init_$Init$(pattern, $this) {
  Regex.call($this, pattern, emptySet());
  return $this;
}
function Regex_init_$Create$(pattern) {
  return Regex_init_$Init$(pattern, objectCreate(protoOf(Regex)));
}
function Companion_3() {
  Companion_instance_3 = this;
  this.t8_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.u8_1 = new RegExp('[\\\\$]', 'g');
  this.v8_1 = new RegExp('\\$', 'g');
}
protoOf(Companion_3).w8 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.t8_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '\\$&');
};
var Companion_instance_3;
function Companion_getInstance_3() {
  if (Companion_instance_3 == null)
    new Companion_3();
  return Companion_instance_3;
}
function Regex(pattern, options) {
  Companion_getInstance_3();
  this.x8_1 = pattern;
  this.y8_1 = toSet_0(options);
  this.z8_1 = new RegExp(pattern, toFlags(options, 'gu'));
  this.a9_1 = null;
  this.b9_1 = null;
}
protoOf(Regex).c9 = function (input) {
  reset(this.z8_1);
  return this.z8_1.test(toString_1(input));
};
protoOf(Regex).toString = function () {
  return this.z8_1.toString();
};
function toFlags(_this__u8e3s4, prepend) {
  return joinToString_0(_this__u8e3s4, '', prepend, VOID, VOID, VOID, toFlags$lambda);
}
function toFlags$lambda(it) {
  return it.f9_1;
}
var STRING_CASE_INSENSITIVE_ORDER;
function substring(_this__u8e3s4, startIndex, endIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex, endIndex);
}
function substring_0(_this__u8e3s4, startIndex) {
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
  this.g9_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).h9 = function (a, b) {
  return this.g9_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0).s1 = function () {
  return this.g9_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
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
function startsWith(_this__u8e3s4, prefix, startIndex, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeStartsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.startsWith(prefix, startIndex);
  } else
    return regionMatches(_this__u8e3s4, startIndex, prefix, 0, prefix.length, ignoreCase);
}
function startsWith_0(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeStartsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.startsWith(prefix, 0);
  } else
    return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
}
function replace(_this__u8e3s4, oldChar, newChar, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp2 = new RegExp(Companion_getInstance_3().w8(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
  // Inline function 'kotlin.text.nativeReplace' call
  var replacement = toString(newChar);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(tmp2, replacement);
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).y = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var element_0 = _iterator__ex2g4s.i();
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).z = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.y(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).n = function () {
  return this.j() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function tryToComputeNext($this) {
  $this.i9_1 = 3;
  $this.k9();
  return $this.i9_1 === 1;
}
function AbstractIterator() {
  this.i9_1 = 0;
  this.j9_1 = null;
}
protoOf(AbstractIterator).h = function () {
  var tmp;
  switch (this.i9_1) {
    case 2:
      tmp = false;
      break;
    case 1:
      tmp = true;
      break;
    case 0:
      tmp = tryToComputeNext(this);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('hasNext called when the iterator is in the FAILED state.');
  }
  return tmp;
};
protoOf(AbstractIterator).i = function () {
  if (this.i9_1 === 1) {
    this.i9_1 = 0;
    return this.j9_1;
  }
  if (this.i9_1 === 2 || !tryToComputeNext(this)) {
    throw NoSuchElementException_init_$Create$();
  }
  this.i9_1 = 0;
  return this.j9_1;
};
protoOf(AbstractIterator).l9 = function (value) {
  this.j9_1 = value;
  this.i9_1 = 1;
};
protoOf(AbstractIterator).m9 = function () {
  this.i9_1 = 2;
};
function IteratorImpl_0($outer) {
  this.o9_1 = $outer;
  this.n9_1 = 0;
}
protoOf(IteratorImpl_0).h = function () {
  return this.n9_1 < this.o9_1.j();
};
protoOf(IteratorImpl_0).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.n9_1;
  this.n9_1 = _unary__edvuaz + 1 | 0;
  return this.o9_1.o(_unary__edvuaz);
};
function ListIteratorImpl_0($outer, index) {
  this.r9_1 = $outer;
  IteratorImpl_0.call(this, $outer);
  Companion_instance_4.n2(index, this.r9_1.j());
  this.n9_1 = index;
}
protoOf(ListIteratorImpl_0).o2 = function () {
  return this.n9_1 > 0;
};
protoOf(ListIteratorImpl_0).p2 = function () {
  return this.n9_1;
};
protoOf(ListIteratorImpl_0).q2 = function () {
  if (!this.o2())
    throw NoSuchElementException_init_$Create$();
  this.n9_1 = this.n9_1 - 1 | 0;
  return this.r9_1.o(this.n9_1);
};
function Companion_4() {
  this.v1_1 = 2147483639;
}
protoOf(Companion_4).j3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_4).n2 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_4).w1 = function (fromIndex, toIndex, size) {
  if (fromIndex < 0 || toIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
  }
  if (fromIndex > toIndex) {
    throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
  }
};
protoOf(Companion_4).c5 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_4).u2 = function (c) {
  var hashCode = 1;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var tmp = imul_0(31, hashCode);
    var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_4).t2 = function (c, other) {
  if (!(c.j() === other.j()))
    return false;
  var otherIterator = other.g();
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var elem = _iterator__ex2g4s.i();
    var elemOther = otherIterator.i();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_4;
function Companion_getInstance_4() {
  return Companion_instance_4;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).g = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).p = function (index) {
  return new ListIteratorImpl_0(this, index);
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_4.t2(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_4.u2(this);
};
function AbstractMap$keys$1$iterator$1($entryIterator) {
  this.s9_1 = $entryIterator;
}
protoOf(AbstractMap$keys$1$iterator$1).h = function () {
  return this.s9_1.h();
};
protoOf(AbstractMap$keys$1$iterator$1).i = function () {
  return this.s9_1.i().a1();
};
function AbstractMap$values$1$iterator$1($entryIterator) {
  this.t9_1 = $entryIterator;
}
protoOf(AbstractMap$values$1$iterator$1).h = function () {
  return this.t9_1.h();
};
protoOf(AbstractMap$values$1$iterator$1).i = function () {
  return this.t9_1.i().b1();
};
function toString_2($this, entry) {
  return toString_3($this, entry.a1()) + '=' + toString_3($this, entry.b1());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.h1();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (equals(element.a1(), key)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function Companion_5() {
}
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractMap$keys$1(this$0) {
  this.u9_1 = this$0;
  AbstractSet.call(this);
}
protoOf(AbstractMap$keys$1).s3 = function (element) {
  return this.u9_1.c1(element);
};
protoOf(AbstractMap$keys$1).y = function (element) {
  if (!true)
    return false;
  return this.s3(element);
};
protoOf(AbstractMap$keys$1).g = function () {
  var entryIterator = this.u9_1.h1().g();
  return new AbstractMap$keys$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$keys$1).j = function () {
  return this.u9_1.j();
};
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap$values$1(this$0) {
  this.v9_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(AbstractMap$values$1).y3 = function (element) {
  return this.v9_1.d1(element);
};
protoOf(AbstractMap$values$1).y = function (element) {
  if (!true)
    return false;
  return this.y3(element);
};
protoOf(AbstractMap$values$1).g = function () {
  var entryIterator = this.v9_1.h1().g();
  return new AbstractMap$values$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$values$1).j = function () {
  return this.v9_1.j();
};
function AbstractMap() {
  this.d3_1 = null;
  this.e3_1 = null;
}
protoOf(AbstractMap).c1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).d1 = function (value) {
  var tmp0 = this.h1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (equals(element.b1(), value)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).f3 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.a1();
  var value = entry.b1();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).e1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).c1(key);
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
  if (!(this.j() === other.j()))
    return false;
  var tmp0 = other.h1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.f3(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).e1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.b1();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode_0(this.h1());
};
protoOf(AbstractMap).n = function () {
  return this.j() === 0;
};
protoOf(AbstractMap).j = function () {
  return this.h1().j();
};
protoOf(AbstractMap).f1 = function () {
  if (this.d3_1 == null) {
    var tmp = this;
    tmp.d3_1 = new AbstractMap$keys$1(this);
  }
  return ensureNotNull(this.d3_1);
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.h1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
protoOf(AbstractMap).g1 = function () {
  if (this.e3_1 == null) {
    var tmp = this;
    tmp.e3_1 = new AbstractMap$values$1(this);
  }
  return ensureNotNull(this.e3_1);
};
function Companion_6() {
}
protoOf(Companion_6).h3 = function (c) {
  var hashCode = 0;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = hashCode;
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_6).g3 = function (c, other) {
  if (!(c.j() === other.j()))
    return false;
  return c.z(other);
};
var Companion_instance_6;
function Companion_getInstance_6() {
  return Companion_instance_6;
}
function AbstractSet() {
  AbstractCollection.call(this);
}
protoOf(AbstractSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_6.g3(this, other);
};
protoOf(AbstractSet).hashCode = function () {
  return Companion_instance_6.h3(this);
};
function ArrayDeque_init_$Init$($this) {
  AbstractMutableList.call($this);
  ArrayDeque.call($this);
  $this.y9_1 = Companion_getInstance_7().aa_1;
  return $this;
}
function ArrayDeque_init_$Create$() {
  return ArrayDeque_init_$Init$(objectCreate(protoOf(ArrayDeque)));
}
function ArrayDeque_init_$Init$_0(elements, $this) {
  AbstractMutableList.call($this);
  ArrayDeque.call($this);
  var tmp = $this;
  // Inline function 'kotlin.collections.toTypedArray' call
  tmp.y9_1 = copyToArray(elements);
  $this.z9_1 = $this.y9_1.length;
  // Inline function 'kotlin.collections.isEmpty' call
  if ($this.y9_1.length === 0)
    $this.y9_1 = Companion_getInstance_7().aa_1;
  return $this;
}
function ArrayDeque_init_$Create$_0(elements) {
  return ArrayDeque_init_$Init$_0(elements, objectCreate(protoOf(ArrayDeque)));
}
function ensureCapacity_0($this, minCapacity) {
  if (minCapacity < 0)
    throw IllegalStateException_init_$Create$_0('Deque is too big.');
  if (minCapacity <= $this.y9_1.length)
    return Unit_instance;
  if ($this.y9_1 === Companion_getInstance_7().aa_1) {
    var tmp = $this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = coerceAtLeast(minCapacity, 10);
    tmp.y9_1 = Array(size);
    return Unit_instance;
  }
  var newCapacity = Companion_instance_4.c5($this.y9_1.length, minCapacity);
  copyElements($this, newCapacity);
}
function copyElements($this, newCapacity) {
  // Inline function 'kotlin.arrayOfNulls' call
  var newElements = Array(newCapacity);
  var tmp0 = $this.y9_1;
  var tmp6 = $this.x9_1;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = $this.y9_1.length;
  arrayCopy(tmp0, newElements, 0, tmp6, endIndex);
  var tmp0_0 = $this.y9_1;
  var tmp4 = $this.y9_1.length - $this.x9_1 | 0;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex_0 = $this.x9_1;
  arrayCopy(tmp0_0, newElements, tmp4, 0, endIndex_0);
  $this.x9_1 = 0;
  $this.y9_1 = newElements;
}
function positiveMod($this, index) {
  return index >= $this.y9_1.length ? index - $this.y9_1.length | 0 : index;
}
function incremented($this, index) {
  return index === get_lastIndex($this.y9_1) ? 0 : index + 1 | 0;
}
function decremented($this, index) {
  return index === 0 ? get_lastIndex($this.y9_1) : index - 1 | 0;
}
function copyCollectionElements($this, internalIndex, elements) {
  var iterator = elements.g();
  var inductionVariable = internalIndex;
  var last = $this.y9_1.length;
  if (inductionVariable < last)
    $l$loop: do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!iterator.h())
        break $l$loop;
      $this.y9_1[index] = iterator.i();
    }
     while (inductionVariable < last);
  var inductionVariable_0 = 0;
  var last_0 = $this.x9_1;
  if (inductionVariable_0 < last_0)
    $l$loop_0: do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (!iterator.h())
        break $l$loop_0;
      $this.y9_1[index_0] = iterator.i();
    }
     while (inductionVariable_0 < last_0);
  $this.z9_1 = $this.z9_1 + elements.j() | 0;
}
function registerModification_0($this) {
  $this.h2_1 = $this.h2_1 + 1 | 0;
}
function Companion_7() {
  Companion_instance_7 = this;
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.aa_1 = [];
  this.ba_1 = 10;
}
var Companion_instance_7;
function Companion_getInstance_7() {
  if (Companion_instance_7 == null)
    new Companion_7();
  return Companion_instance_7;
}
protoOf(ArrayDeque).j = function () {
  return this.z9_1;
};
protoOf(ArrayDeque).n = function () {
  return this.z9_1 === 0;
};
protoOf(ArrayDeque).ca = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.z9_1 + 1 | 0);
  this.x9_1 = decremented(this, this.x9_1);
  this.y9_1[this.x9_1] = element;
  this.z9_1 = this.z9_1 + 1 | 0;
};
protoOf(ArrayDeque).da = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.z9_1 + 1 | 0);
  var tmp = this.y9_1;
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.z9_1;
  tmp[positiveMod(this, this.x9_1 + index | 0)] = element;
  this.z9_1 = this.z9_1 + 1 | 0;
};
protoOf(ArrayDeque).ea = function () {
  if (this.n())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = this.x9_1;
  var element = this.y9_1[internalIndex];
  this.y9_1[this.x9_1] = null;
  this.x9_1 = incremented(this, this.x9_1);
  this.z9_1 = this.z9_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).fa = function () {
  return this.n() ? null : this.ea();
};
protoOf(ArrayDeque).ga = function () {
  if (this.n())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = get_lastIndex_0(this);
  var internalLastIndex = positiveMod(this, this.x9_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var element = this.y9_1[internalLastIndex];
  this.y9_1[internalLastIndex] = null;
  this.z9_1 = this.z9_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).e = function (element) {
  this.da(element);
  return true;
};
protoOf(ArrayDeque).r2 = function (index, element) {
  Companion_instance_4.n2(index, this.z9_1);
  if (index === this.z9_1) {
    this.da(element);
    return Unit_instance;
  } else if (index === 0) {
    this.ca(element);
    return Unit_instance;
  }
  registerModification_0(this);
  ensureCapacity_0(this, this.z9_1 + 1 | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.x9_1 + index | 0);
  if (index < (this.z9_1 + 1 | 0) >> 1) {
    var decrementedInternalIndex = decremented(this, internalIndex);
    var decrementedHead = decremented(this, this.x9_1);
    if (decrementedInternalIndex >= this.x9_1) {
      this.y9_1[decrementedHead] = this.y9_1[this.x9_1];
      var tmp0 = this.y9_1;
      var tmp2 = this.y9_1;
      var tmp4 = this.x9_1;
      var tmp6 = this.x9_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0, tmp2, tmp4, tmp6, endIndex);
    } else {
      var tmp0_0 = this.y9_1;
      var tmp2_0 = this.y9_1;
      var tmp4_0 = this.x9_1 - 1 | 0;
      var tmp6_0 = this.x9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = this.y9_1.length;
      arrayCopy(tmp0_0, tmp2_0, tmp4_0, tmp6_0, endIndex_0);
      this.y9_1[this.y9_1.length - 1 | 0] = this.y9_1[0];
      var tmp0_1 = this.y9_1;
      var tmp2_1 = this.y9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0_1, tmp2_1, 0, 1, endIndex_1);
    }
    this.y9_1[decrementedInternalIndex] = element;
    this.x9_1 = decrementedHead;
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = this.z9_1;
    var tail = positiveMod(this, this.x9_1 + index_0 | 0);
    if (internalIndex < tail) {
      var tmp0_2 = this.y9_1;
      var tmp2_2 = this.y9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = internalIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_2, destinationOffset, internalIndex, tail);
    } else {
      var tmp0_3 = this.y9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.y9_1;
      arrayCopy(tmp0_3, destination, 1, 0, tail);
      this.y9_1[0] = this.y9_1[this.y9_1.length - 1 | 0];
      var tmp0_4 = this.y9_1;
      var tmp2_3 = this.y9_1;
      var tmp4_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = this.y9_1.length - 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, tmp4_1, internalIndex, endIndex_2);
    }
    this.y9_1[internalIndex] = element;
  }
  this.z9_1 = this.z9_1 + 1 | 0;
};
protoOf(ArrayDeque).q = function (elements) {
  if (elements.n())
    return false;
  registerModification_0(this);
  ensureCapacity_0(this, this.z9_1 + elements.j() | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.z9_1;
  var tmp$ret$0 = positiveMod(this, this.x9_1 + index | 0);
  copyCollectionElements(this, tmp$ret$0, elements);
  return true;
};
protoOf(ArrayDeque).o = function (index) {
  Companion_instance_4.j3(index, this.z9_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = positiveMod(this, this.x9_1 + index | 0);
  return this.y9_1[internalIndex];
};
protoOf(ArrayDeque).b2 = function (index, element) {
  Companion_instance_4.j3(index, this.z9_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.x9_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var oldElement = this.y9_1[internalIndex];
  this.y9_1[internalIndex] = element;
  return oldElement;
};
protoOf(ArrayDeque).y = function (element) {
  return !(this.s2(element) === -1);
};
protoOf(ArrayDeque).s2 = function (element) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.z9_1;
  var tail = positiveMod(this, this.x9_1 + index | 0);
  if (this.x9_1 < tail) {
    var inductionVariable = this.x9_1;
    if (inductionVariable < tail)
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (equals(element, this.y9_1[index_0]))
          return index_0 - this.x9_1 | 0;
      }
       while (inductionVariable < tail);
  } else {
    var tmp;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.n()) {
      tmp = this.x9_1 >= tail;
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable_0 = this.x9_1;
      var last = this.y9_1.length;
      if (inductionVariable_0 < last)
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, this.y9_1[index_1]))
            return index_1 - this.x9_1 | 0;
        }
         while (inductionVariable_0 < last);
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < tail)
        do {
          var index_2 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (equals(element, this.y9_1[index_2]))
            return (index_2 + this.y9_1.length | 0) - this.x9_1 | 0;
        }
         while (inductionVariable_1 < tail);
    }
  }
  return -1;
};
protoOf(ArrayDeque).i2 = function (index) {
  Companion_instance_4.j3(index, this.z9_1);
  if (index === get_lastIndex_0(this)) {
    return this.ga();
  } else if (index === 0) {
    return this.ea();
  }
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.x9_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var element = this.y9_1[internalIndex];
  if (index < this.z9_1 >> 1) {
    if (internalIndex >= this.x9_1) {
      var tmp0 = this.y9_1;
      var tmp2 = this.y9_1;
      var tmp4 = this.x9_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var startIndex = this.x9_1;
      arrayCopy(tmp0, tmp2, tmp4, startIndex, internalIndex);
    } else {
      var tmp0_0 = this.y9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.y9_1;
      arrayCopy(tmp0_0, destination, 1, 0, internalIndex);
      this.y9_1[0] = this.y9_1[this.y9_1.length - 1 | 0];
      var tmp0_1 = this.y9_1;
      var tmp2_0 = this.y9_1;
      var tmp4_0 = this.x9_1 + 1 | 0;
      var tmp6 = this.x9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.y9_1.length - 1 | 0;
      arrayCopy(tmp0_1, tmp2_0, tmp4_0, tmp6, endIndex);
    }
    this.y9_1[this.x9_1] = null;
    this.x9_1 = incremented(this, this.x9_1);
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = get_lastIndex_0(this);
    var internalLastIndex = positiveMod(this, this.x9_1 + index_0 | 0);
    if (internalIndex <= internalLastIndex) {
      var tmp0_2 = this.y9_1;
      var tmp2_1 = this.y9_1;
      var tmp6_0 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_1, internalIndex, tmp6_0, endIndex_0);
    } else {
      var tmp0_3 = this.y9_1;
      var tmp2_2 = this.y9_1;
      var tmp6_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = this.y9_1.length;
      arrayCopy(tmp0_3, tmp2_2, internalIndex, tmp6_1, endIndex_1);
      this.y9_1[this.y9_1.length - 1 | 0] = this.y9_1[0];
      var tmp0_4 = this.y9_1;
      var tmp2_3 = this.y9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, 0, 1, endIndex_2);
    }
    this.y9_1[internalLastIndex] = null;
  }
  this.z9_1 = this.z9_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).ha = function (array) {
  var tmp = array.length >= this.z9_1 ? array : arrayOfNulls(array, this.z9_1);
  var dest = isArray(tmp) ? tmp : THROW_CCE();
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.z9_1;
  var tail = positiveMod(this, this.x9_1 + index | 0);
  if (this.x9_1 < tail) {
    var tmp0 = this.y9_1;
    // Inline function 'kotlin.collections.copyInto' call
    var startIndex = this.x9_1;
    arrayCopy(tmp0, dest, 0, startIndex, tail);
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.n()) {
      var tmp0_0 = this.y9_1;
      var tmp6 = this.x9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.y9_1.length;
      arrayCopy(tmp0_0, dest, 0, tmp6, endIndex);
      var tmp0_1 = this.y9_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = this.y9_1.length - this.x9_1 | 0;
      arrayCopy(tmp0_1, dest, destinationOffset, 0, tail);
    }
  }
  var tmp_0 = terminateCollectionToArray(this.z9_1, dest);
  return isArray(tmp_0) ? tmp_0 : THROW_CCE();
};
protoOf(ArrayDeque).l3 = function () {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.z9_1;
  var tmp$ret$0 = Array(size);
  return this.ha(tmp$ret$0);
};
protoOf(ArrayDeque).toArray = function () {
  return this.l3();
};
function ArrayDeque() {
  Companion_getInstance_7();
  this.x9_1 = 0;
  this.z9_1 = 0;
}
function collectionToArrayCommonImpl(collection) {
  if (collection.n()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.j();
  var destination = Array(size);
  var iterator = collection.g();
  var index = 0;
  while (iterator.h()) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    destination[_unary__edvuaz] = iterator.i();
  }
  return destination;
}
function emptyList() {
  return EmptyList_getInstance();
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.j() - 1 | 0;
}
function get_indices_0(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.j() - 1 | 0);
}
function mutableListOf(elements) {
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
function EmptyList() {
  EmptyList_instance = this;
  this.ia_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.n();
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
protoOf(EmptyList).j = function () {
  return 0;
};
protoOf(EmptyList).n = function () {
  return true;
};
protoOf(EmptyList).ja = function (element) {
  return false;
};
protoOf(EmptyList).y = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.ja(tmp);
};
protoOf(EmptyList).o = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).g = function () {
  return EmptyIterator_instance;
};
protoOf(EmptyList).p = function (index) {
  if (!(index === 0))
    throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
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
protoOf(EmptyIterator).h = function () {
  return false;
};
protoOf(EmptyIterator).o2 = function () {
  return false;
};
protoOf(EmptyIterator).p2 = function () {
  return 0;
};
protoOf(EmptyIterator).i = function () {
  throw NoSuchElementException_init_$Create$();
};
protoOf(EmptyIterator).q2 = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.j()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.o(0));
    default:
      return _this__u8e3s4;
  }
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function IndexedValue(index, value) {
  this.ka_1 = index;
  this.la_1 = value;
}
protoOf(IndexedValue).toString = function () {
  return 'IndexedValue(index=' + this.ka_1 + ', value=' + toString_0(this.la_1) + ')';
};
protoOf(IndexedValue).hashCode = function () {
  var result = this.ka_1;
  result = imul_0(result, 31) + (this.la_1 == null ? 0 : hashCode_0(this.la_1)) | 0;
  return result;
};
protoOf(IndexedValue).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof IndexedValue))
    return false;
  if (!(this.ka_1 === other.ka_1))
    return false;
  if (!equals(this.la_1, other.la_1))
    return false;
  return true;
};
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.j();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function IndexingIterable(iteratorFactory) {
  this.ma_1 = iteratorFactory;
}
protoOf(IndexingIterable).g = function () {
  return new IndexingIterator(this.ma_1());
};
function IndexingIterator(iterator) {
  this.na_1 = iterator;
  this.oa_1 = 0;
}
protoOf(IndexingIterator).h = function () {
  return this.na_1.h();
};
protoOf(IndexingIterator).i = function () {
  var _unary__edvuaz = this.oa_1;
  this.oa_1 = _unary__edvuaz + 1 | 0;
  return new IndexedValue(checkIndexOverflow(_unary__edvuaz), this.na_1.i());
};
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.pa(key);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.getOrElseNullable' call
    var value = _this__u8e3s4.e1(key);
    if (value == null && !_this__u8e3s4.c1(key)) {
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
    switch (_this__u8e3s4.j()) {
      case 0:
        tmp = emptyMap();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.o(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = mapOf(tmp_0);
        break;
      default:
        tmp = toMap_0(_this__u8e3s4, LinkedHashMap_init_$Create$_0(mapCapacity(_this__u8e3s4.j())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyMap(toMap_0(_this__u8e3s4, LinkedHashMap_init_$Create$()));
}
function toMutableMap(_this__u8e3s4) {
  return LinkedHashMap_init_$Create$_1(_this__u8e3s4);
}
function plus_1(_this__u8e3s4, map) {
  // Inline function 'kotlin.apply' call
  var this_0 = LinkedHashMap_init_$Create$_1(_this__u8e3s4);
  this_0.t3(map);
  return this_0;
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.qa_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.n();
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
protoOf(EmptyMap).j = function () {
  return 0;
};
protoOf(EmptyMap).n = function () {
  return true;
};
protoOf(EmptyMap).ra = function (key) {
  return false;
};
protoOf(EmptyMap).c1 = function (key) {
  if (!true)
    return false;
  return this.ra(key);
};
protoOf(EmptyMap).sa = function (key) {
  return null;
};
protoOf(EmptyMap).e1 = function (key) {
  if (!true)
    return null;
  return this.sa(key);
};
protoOf(EmptyMap).h1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).f1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).g1 = function () {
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
  switch (_this__u8e3s4.j()) {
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
    var key = _destruct__k2r9zo.va();
    var value = _destruct__k2r9zo.wa();
    _this__u8e3s4.b3(key, value);
  }
}
function putAll_0(_this__u8e3s4, pairs) {
  var _iterator__ex2g4s = pairs.g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var key = _destruct__k2r9zo.va();
    var value = _destruct__k2r9zo.wa();
    _this__u8e3s4.b3(key, value);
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
    return _this__u8e3s4.q(elements);
  else {
    var result = false;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (_this__u8e3s4.e(item))
        result = true;
    }
    return result;
  }
}
function IntIterator() {
}
protoOf(IntIterator).i = function () {
  return this.xa();
};
function SequenceScope() {
}
function iterator(block) {
  var iterator = new SequenceBuilderIterator();
  iterator.cb_1 = createCoroutineUnintercepted(block, iterator, iterator);
  return iterator;
}
function nextNotReady($this) {
  if (!$this.h())
    throw NoSuchElementException_init_$Create$();
  else
    return $this.i();
}
function exceptionalState($this) {
  switch ($this.za_1) {
    case 4:
      return NoSuchElementException_init_$Create$();
    case 5:
      return IllegalStateException_init_$Create$_0('Iterator has failed.');
    default:
      return IllegalStateException_init_$Create$_0('Unexpected state of the iterator: ' + $this.za_1);
  }
}
function SequenceBuilderIterator() {
  SequenceScope.call(this);
  this.za_1 = 0;
  this.ab_1 = null;
  this.bb_1 = null;
  this.cb_1 = null;
}
protoOf(SequenceBuilderIterator).h = function () {
  while (true) {
    switch (this.za_1) {
      case 0:
        break;
      case 1:
        if (ensureNotNull(this.bb_1).h()) {
          this.za_1 = 2;
          return true;
        } else {
          this.bb_1 = null;
        }

        break;
      case 4:
        return false;
      case 3:
      case 2:
        return true;
      default:
        throw exceptionalState(this);
    }
    this.za_1 = 5;
    var step = ensureNotNull(this.cb_1);
    this.cb_1 = null;
    // Inline function 'kotlin.coroutines.resume' call
    // Inline function 'kotlin.Companion.success' call
    var tmp$ret$1 = _Result___init__impl__xyqfz8(Unit_instance);
    step.a7(tmp$ret$1);
  }
};
protoOf(SequenceBuilderIterator).i = function () {
  switch (this.za_1) {
    case 0:
    case 1:
      return nextNotReady(this);
    case 2:
      this.za_1 = 1;
      return ensureNotNull(this.bb_1).i();
    case 3:
      this.za_1 = 0;
      var result = this.ab_1;
      this.ab_1 = null;
      return result;
    default:
      throw exceptionalState(this);
  }
};
protoOf(SequenceBuilderIterator).ya = function (value, $completion) {
  this.ab_1 = value;
  this.za_1 = 3;
  this.cb_1 = $completion;
  return get_COROUTINE_SUSPENDED();
};
protoOf(SequenceBuilderIterator).db = function (result) {
  // Inline function 'kotlin.getOrThrow' call
  throwOnFailure(result);
  _Result___get_value__impl__bjfvqg(result);
  this.za_1 = 4;
};
protoOf(SequenceBuilderIterator).a7 = function (result) {
  return this.db(result);
};
protoOf(SequenceBuilderIterator).v6 = function () {
  return EmptyCoroutineContext_getInstance();
};
function calcNext($this) {
  while ($this.eb_1.h()) {
    var item = $this.eb_1.i();
    if ($this.hb_1.kb_1(item) === $this.hb_1.jb_1) {
      $this.gb_1 = item;
      $this.fb_1 = 1;
      return Unit_instance;
    }
  }
  $this.fb_1 = 0;
}
function FilteringSequence$iterator$1(this$0) {
  this.hb_1 = this$0;
  this.eb_1 = this$0.ib_1.g();
  this.fb_1 = -1;
  this.gb_1 = null;
}
protoOf(FilteringSequence$iterator$1).i = function () {
  if (this.fb_1 === -1) {
    calcNext(this);
  }
  if (this.fb_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var result = this.gb_1;
  this.gb_1 = null;
  this.fb_1 = -1;
  return result;
};
protoOf(FilteringSequence$iterator$1).h = function () {
  if (this.fb_1 === -1) {
    calcNext(this);
  }
  return this.fb_1 === 1;
};
function FilteringSequence(sequence, sendWhen, predicate) {
  sendWhen = sendWhen === VOID ? true : sendWhen;
  this.ib_1 = sequence;
  this.jb_1 = sendWhen;
  this.kb_1 = predicate;
}
protoOf(FilteringSequence).g = function () {
  return new FilteringSequence$iterator$1(this);
};
function TransformingSequence$iterator$1(this$0) {
  this.mb_1 = this$0;
  this.lb_1 = this$0.nb_1.g();
}
protoOf(TransformingSequence$iterator$1).i = function () {
  return this.mb_1.ob_1(this.lb_1.i());
};
protoOf(TransformingSequence$iterator$1).h = function () {
  return this.lb_1.h();
};
function TransformingSequence(sequence, transformer) {
  this.nb_1 = sequence;
  this.ob_1 = transformer;
}
protoOf(TransformingSequence).g = function () {
  return new TransformingSequence$iterator$1(this);
};
function setOf_0(elements) {
  return toSet(elements);
}
function emptySet() {
  return EmptySet_getInstance();
}
function EmptySet() {
  EmptySet_instance = this;
  this.pb_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.n();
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
protoOf(EmptySet).j = function () {
  return 0;
};
protoOf(EmptySet).n = function () {
  return true;
};
protoOf(EmptySet).ja = function (element) {
  return false;
};
protoOf(EmptySet).y = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.ja(tmp);
};
protoOf(EmptySet).qb = function (elements) {
  return elements.n();
};
protoOf(EmptySet).z = function (elements) {
  return this.qb(elements);
};
protoOf(EmptySet).g = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function optimizeReadOnlySet(_this__u8e3s4) {
  switch (_this__u8e3s4.j()) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4.g().i());
    default:
      return _this__u8e3s4;
  }
}
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function checkWindowSizeStep(size, step) {
  // Inline function 'kotlin.require' call
  if (!(size > 0 && step > 0)) {
    var message = !(size === step) ? 'Both size ' + size + ' and step ' + step + ' must be greater than zero.' : 'size ' + size + ' must be greater than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function windowedIterator(iterator_0, size, step, partialWindows, reuseBuffer) {
  if (!iterator_0.h())
    return EmptyIterator_instance;
  return iterator(windowedIterator$slambda_0(size, step, iterator_0, reuseBuffer, partialWindows, null));
}
function RingBuffer_init_$Init$(capacity, $this) {
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp$ret$0 = Array(capacity);
  RingBuffer.call($this, tmp$ret$0, 0);
  return $this;
}
function RingBuffer_init_$Create$(capacity) {
  return RingBuffer_init_$Init$(capacity, objectCreate(protoOf(RingBuffer)));
}
function RingBuffer$iterator$1(this$0) {
  this.vb_1 = this$0;
  AbstractIterator.call(this);
  this.tb_1 = this$0.zb_1;
  this.ub_1 = this$0.yb_1;
}
protoOf(RingBuffer$iterator$1).k9 = function () {
  if (this.tb_1 === 0) {
    this.m9();
  } else {
    this.l9(this.vb_1.wb_1[this.ub_1]);
    var tmp = this;
    var tmp0 = this.vb_1;
    // Inline function 'kotlin.collections.RingBuffer.forward' call
    tmp.ub_1 = (this.ub_1 + 1 | 0) % tmp0.xb_1 | 0;
    this.tb_1 = this.tb_1 - 1 | 0;
  }
};
function RingBuffer(buffer, filledSize) {
  AbstractList.call(this);
  this.wb_1 = buffer;
  // Inline function 'kotlin.require' call
  if (!(filledSize >= 0)) {
    var message = 'ring buffer filled size should not be negative but it is ' + filledSize;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(filledSize <= this.wb_1.length)) {
    var message_0 = 'ring buffer filled size: ' + filledSize + ' cannot be larger than the buffer size: ' + this.wb_1.length;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  this.xb_1 = this.wb_1.length;
  this.yb_1 = 0;
  this.zb_1 = filledSize;
}
protoOf(RingBuffer).j = function () {
  return this.zb_1;
};
protoOf(RingBuffer).o = function (index) {
  Companion_instance_4.j3(index, this.zb_1);
  // Inline function 'kotlin.collections.RingBuffer.forward' call
  var tmp$ret$0 = (this.yb_1 + index | 0) % this.xb_1 | 0;
  return this.wb_1[tmp$ret$0];
};
protoOf(RingBuffer).ac = function () {
  return this.zb_1 === this.xb_1;
};
protoOf(RingBuffer).g = function () {
  return new RingBuffer$iterator$1(this);
};
protoOf(RingBuffer).ha = function (array) {
  var tmp;
  if (array.length < this.zb_1) {
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.zb_1;
    tmp = copyOf_0(array, newSize);
  } else {
    tmp = isArray(array) ? array : THROW_CCE();
  }
  var result = tmp;
  var size = this.zb_1;
  var widx = 0;
  var idx = this.yb_1;
  while (widx < size && idx < this.xb_1) {
    result[widx] = this.wb_1[idx];
    widx = widx + 1 | 0;
    idx = idx + 1 | 0;
  }
  idx = 0;
  while (widx < size) {
    result[widx] = this.wb_1[idx];
    widx = widx + 1 | 0;
    idx = idx + 1 | 0;
  }
  var tmp_0 = terminateCollectionToArray(size, result);
  return isArray(tmp_0) ? tmp_0 : THROW_CCE();
};
protoOf(RingBuffer).l3 = function () {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.zb_1;
  var tmp$ret$0 = Array(size);
  return this.ha(tmp$ret$0);
};
protoOf(RingBuffer).toArray = function () {
  return this.l3();
};
protoOf(RingBuffer).bc = function (maxCapacity) {
  var newCapacity = coerceAtMost((this.xb_1 + (this.xb_1 >> 1) | 0) + 1 | 0, maxCapacity);
  var tmp;
  if (this.yb_1 === 0) {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.wb_1;
    tmp = copyOf_0(this_0, newCapacity);
  } else {
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp$ret$1 = Array(newCapacity);
    tmp = this.ha(tmp$ret$1);
  }
  var newBuffer = tmp;
  return new RingBuffer(newBuffer, this.zb_1);
};
protoOf(RingBuffer).cc = function (element) {
  if (this.ac()) {
    throw IllegalStateException_init_$Create$_0('ring buffer is full');
  }
  // Inline function 'kotlin.collections.RingBuffer.forward' call
  var tmp$ret$0 = (this.yb_1 + this.zb_1 | 0) % this.xb_1 | 0;
  this.wb_1[tmp$ret$0] = element;
  this.zb_1 = this.zb_1 + 1 | 0;
};
protoOf(RingBuffer).dc = function (n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = "n shouldn't be negative but it is " + n;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(n <= this.zb_1)) {
    var message_0 = "n shouldn't be greater than the buffer size: n = " + n + ', size = ' + this.zb_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  if (n > 0) {
    var start = this.yb_1;
    // Inline function 'kotlin.collections.RingBuffer.forward' call
    var end = (start + n | 0) % this.xb_1 | 0;
    if (start > end) {
      fill(this.wb_1, null, start, this.xb_1);
      fill(this.wb_1, null, 0, end);
    } else {
      fill(this.wb_1, null, start, end);
    }
    this.yb_1 = end;
    this.zb_1 = this.zb_1 - n | 0;
  }
};
function windowedIterator$slambda($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation) {
  this.mc_1 = $size;
  this.nc_1 = $step;
  this.oc_1 = $iterator;
  this.pc_1 = $reuseBuffer;
  this.qc_1 = $partialWindows;
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(windowedIterator$slambda).zc = function ($this$iterator, $completion) {
  var tmp = this.ad($this$iterator, $completion);
  tmp.r6_1 = Unit_instance;
  tmp.s6_1 = null;
  return tmp.x6();
};
protoOf(windowedIterator$slambda).o7 = function (p1, $completion) {
  return this.zc(p1 instanceof SequenceScope ? p1 : THROW_CCE(), $completion);
};
protoOf(windowedIterator$slambda).x6 = function () {
  var suspendResult = this.r6_1;
  $sm: do
    try {
      var tmp = this.p6_1;
      switch (tmp) {
        case 0:
          this.q6_1 = 21;
          var bufferInitialCapacity = coerceAtMost(this.mc_1, 1024);
          this.uc_1 = this.nc_1 - this.mc_1 | 0;
          if (this.uc_1 >= 0) {
            this.sc_1 = ArrayList_init_$Create$_0(bufferInitialCapacity);
            this.tc_1 = 0;
            var tmp_0 = this;
            tmp_0.wc_1 = this.oc_1;
            this.p6_1 = 12;
            continue $sm;
          } else {
            this.xc_1 = RingBuffer_init_$Create$(bufferInitialCapacity);
            var tmp_1 = this;
            tmp_1.yc_1 = this.oc_1;
            this.p6_1 = 1;
            continue $sm;
          }

        case 1:
          if (!this.yc_1.h()) {
            this.p6_1 = 5;
            continue $sm;
          }

          var e = this.yc_1.i();
          this.xc_1.cc(e);
          if (this.xc_1.ac()) {
            if (this.xc_1.zb_1 < this.mc_1) {
              this.xc_1 = this.xc_1.bc(this.mc_1);
              this.p6_1 = 1;
              continue $sm;
            } else {
              this.p6_1 = 2;
              continue $sm;
            }
          } else {
            this.p6_1 = 4;
            continue $sm;
          }

        case 2:
          this.p6_1 = 3;
          suspendResult = this.rc_1.ya(this.pc_1 ? this.xc_1 : ArrayList_init_$Create$_1(this.xc_1), this);
          if (suspendResult === get_COROUTINE_SUSPENDED()) {
            return suspendResult;
          }

          continue $sm;
        case 3:
          this.xc_1.dc(this.nc_1);
          this.p6_1 = 4;
          continue $sm;
        case 4:
          this.p6_1 = 1;
          continue $sm;
        case 5:
          if (this.qc_1) {
            this.p6_1 = 6;
            continue $sm;
          } else {
            this.p6_1 = 11;
            continue $sm;
          }

        case 6:
          if (!(this.xc_1.zb_1 > this.nc_1)) {
            this.p6_1 = 8;
            continue $sm;
          }

          this.p6_1 = 7;
          suspendResult = this.rc_1.ya(this.pc_1 ? this.xc_1 : ArrayList_init_$Create$_1(this.xc_1), this);
          if (suspendResult === get_COROUTINE_SUSPENDED()) {
            return suspendResult;
          }

          continue $sm;
        case 7:
          this.xc_1.dc(this.nc_1);
          this.p6_1 = 6;
          continue $sm;
        case 8:
          if (!this.xc_1.n()) {
            this.p6_1 = 9;
            suspendResult = this.rc_1.ya(this.xc_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }
            continue $sm;
          } else {
            this.p6_1 = 10;
            continue $sm;
          }

        case 9:
          this.p6_1 = 10;
          continue $sm;
        case 10:
          this.p6_1 = 11;
          continue $sm;
        case 11:
          this.p6_1 = 20;
          continue $sm;
        case 12:
          if (!this.wc_1.h()) {
            this.p6_1 = 16;
            continue $sm;
          }

          this.vc_1 = this.wc_1.i();
          if (this.tc_1 > 0) {
            this.tc_1 = this.tc_1 - 1 | 0;
            this.p6_1 = 12;
            continue $sm;
          } else {
            this.p6_1 = 13;
            continue $sm;
          }

        case 13:
          this.sc_1.e(this.vc_1);
          if (this.sc_1.j() === this.mc_1) {
            this.p6_1 = 14;
            suspendResult = this.rc_1.ya(this.sc_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }
            continue $sm;
          } else {
            this.p6_1 = 15;
            continue $sm;
          }

        case 14:
          if (this.pc_1) {
            this.sc_1.k3();
          } else
            this.sc_1 = ArrayList_init_$Create$_0(this.mc_1);
          this.tc_1 = this.uc_1;
          this.p6_1 = 15;
          continue $sm;
        case 15:
          this.p6_1 = 12;
          continue $sm;
        case 16:
          if (!this.sc_1.n()) {
            if (this.qc_1 || this.sc_1.j() === this.mc_1) {
              this.p6_1 = 17;
              suspendResult = this.rc_1.ya(this.sc_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.p6_1 = 18;
              continue $sm;
            }
          } else {
            this.p6_1 = 19;
            continue $sm;
          }

        case 17:
          this.p6_1 = 18;
          continue $sm;
        case 18:
          this.p6_1 = 19;
          continue $sm;
        case 19:
          this.p6_1 = 20;
          continue $sm;
        case 20:
          return Unit_instance;
        case 21:
          throw this.s6_1;
      }
    } catch ($p) {
      var e_0 = $p;
      if (this.q6_1 === 21) {
        throw e_0;
      } else {
        this.p6_1 = this.q6_1;
        this.s6_1 = e_0;
      }
    }
   while (true);
};
protoOf(windowedIterator$slambda).ad = function ($this$iterator, completion) {
  var i = new windowedIterator$slambda(this.mc_1, this.nc_1, this.oc_1, this.pc_1, this.qc_1, completion);
  i.rc_1 = $this$iterator;
  return i;
};
function windowedIterator$slambda_0($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation) {
  var i = new windowedIterator$slambda($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation);
  var l = function ($this$iterator, $completion) {
    return i.zc($this$iterator, $completion);
  };
  l.$arity = 1;
  return l;
}
function naturalOrder() {
  var tmp = NaturalOrderComparator_instance;
  return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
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
function NaturalOrderComparator() {
}
protoOf(NaturalOrderComparator).bd = function (a, b) {
  return compareTo(a, b);
};
protoOf(NaturalOrderComparator).compare = function (a, b) {
  var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
  return this.bd(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
};
var NaturalOrderComparator_instance;
function NaturalOrderComparator_getInstance() {
  return NaturalOrderComparator_instance;
}
function Continuation() {
}
function Key() {
}
var Key_instance;
function Key_getInstance() {
  return Key_instance;
}
function ContinuationInterceptor() {
}
function EmptyCoroutineContext() {
  EmptyCoroutineContext_instance = this;
  this.cd_1 = new Long(0, 0);
}
protoOf(EmptyCoroutineContext).b7 = function (key) {
  return null;
};
protoOf(EmptyCoroutineContext).hashCode = function () {
  return 0;
};
protoOf(EmptyCoroutineContext).toString = function () {
  return 'EmptyCoroutineContext';
};
var EmptyCoroutineContext_instance;
function EmptyCoroutineContext_getInstance() {
  if (EmptyCoroutineContext_instance == null)
    new EmptyCoroutineContext();
  return EmptyCoroutineContext_instance;
}
function get_COROUTINE_SUSPENDED() {
  return CoroutineSingletons_COROUTINE_SUSPENDED_getInstance();
}
var CoroutineSingletons_COROUTINE_SUSPENDED_instance;
var CoroutineSingletons_UNDECIDED_instance;
var CoroutineSingletons_RESUMED_instance;
var CoroutineSingletons_entriesInitialized;
function CoroutineSingletons_initEntries() {
  if (CoroutineSingletons_entriesInitialized)
    return Unit_instance;
  CoroutineSingletons_entriesInitialized = true;
  CoroutineSingletons_COROUTINE_SUSPENDED_instance = new CoroutineSingletons('COROUTINE_SUSPENDED', 0);
  CoroutineSingletons_UNDECIDED_instance = new CoroutineSingletons('UNDECIDED', 1);
  CoroutineSingletons_RESUMED_instance = new CoroutineSingletons('RESUMED', 2);
}
function CoroutineSingletons(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function CoroutineSingletons_COROUTINE_SUSPENDED_getInstance() {
  CoroutineSingletons_initEntries();
  return CoroutineSingletons_COROUTINE_SUSPENDED_instance;
}
function EnumEntriesList(entries) {
  AbstractList.call(this);
  this.dd_1 = entries;
}
protoOf(EnumEntriesList).j = function () {
  return this.dd_1.length;
};
protoOf(EnumEntriesList).o = function (index) {
  Companion_instance_4.j3(index, this.dd_1.length);
  return this.dd_1[index];
};
protoOf(EnumEntriesList).ed = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.dd_1, element.j1_1);
  return target === element;
};
protoOf(EnumEntriesList).y = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.ed(element instanceof Enum ? element : THROW_CCE());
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
  this.fd_1 = defaultPlatformRandom();
}
protoOf(Default).gd = function (bitCount) {
  return this.fd_1.gd(bitCount);
};
protoOf(Default).xa = function () {
  return this.fd_1.xa();
};
protoOf(Default).r = function (until) {
  return this.fd_1.r(until);
};
protoOf(Default).hd = function (from, until) {
  return this.fd_1.hd(from, until);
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
protoOf(Random).xa = function () {
  return this.gd(32);
};
protoOf(Random).r = function (until) {
  return this.hd(0, until);
};
protoOf(Random).hd = function (from, until) {
  checkRangeBounds(from, until);
  var n = until - from | 0;
  if (n > 0 || n === -2147483648) {
    var tmp;
    if ((n & (-n | 0)) === n) {
      var bitCount = fastLog2(n);
      tmp = this.gd(bitCount);
    } else {
      var v;
      do {
        var bits = this.xa() >>> 1 | 0;
        v = bits % n | 0;
      }
       while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
      tmp = v;
    }
    var rnd = tmp;
    return from + rnd | 0;
  } else {
    while (true) {
      var rnd_0 = this.xa();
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
  if (!!(($this.id_1 | $this.jd_1 | $this.kd_1 | $this.ld_1 | $this.md_1) === 0)) {
    var message = 'Initial state must have at least one non-zero element.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function Companion_8() {
  Companion_instance_8 = this;
  this.od_1 = new Long(0, 0);
}
var Companion_instance_8;
function Companion_getInstance_8() {
  if (Companion_instance_8 == null)
    new Companion_8();
  return Companion_instance_8;
}
function XorWowRandom(x, y, z, w, v, addend) {
  Companion_getInstance_8();
  Random.call(this);
  this.id_1 = x;
  this.jd_1 = y;
  this.kd_1 = z;
  this.ld_1 = w;
  this.md_1 = v;
  this.nd_1 = addend;
  checkInvariants(this);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 64)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.xa();
    }
     while (inductionVariable < 64);
}
protoOf(XorWowRandom).xa = function () {
  var t = this.id_1;
  t = t ^ (t >>> 2 | 0);
  this.id_1 = this.jd_1;
  this.jd_1 = this.kd_1;
  this.kd_1 = this.ld_1;
  var v0 = this.md_1;
  this.ld_1 = v0;
  t = t ^ t << 1 ^ v0 ^ v0 << 4;
  this.md_1 = t;
  this.nd_1 = this.nd_1 + 362437 | 0;
  return t + this.nd_1 | 0;
};
protoOf(XorWowRandom).gd = function (bitCount) {
  return takeUpperBits(this.xa(), bitCount);
};
function Companion_9() {
  Companion_instance_9 = this;
  this.t_1 = new IntRange(1, 0);
}
var Companion_instance_9;
function Companion_getInstance_9() {
  if (Companion_instance_9 == null)
    new Companion_9();
  return Companion_instance_9;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_9();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).sd = function () {
  return this.td_1;
};
protoOf(IntRange).wd = function () {
  return this.ud_1;
};
protoOf(IntRange).n = function () {
  return this.td_1 > this.ud_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.n() && other.n() || (this.td_1 === other.td_1 && this.ud_1 === other.ud_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.n() ? -1 : imul_0(31, this.td_1) + this.ud_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.td_1 + '..' + this.ud_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.xd_1 = step;
  this.yd_1 = last;
  this.zd_1 = this.xd_1 > 0 ? first <= last : first >= last;
  this.ae_1 = this.zd_1 ? first : this.yd_1;
}
protoOf(IntProgressionIterator).h = function () {
  return this.zd_1;
};
protoOf(IntProgressionIterator).xa = function () {
  var value = this.ae_1;
  if (value === this.yd_1) {
    if (!this.zd_1)
      throw NoSuchElementException_init_$Create$();
    this.zd_1 = false;
  } else {
    this.ae_1 = this.ae_1 + this.xd_1 | 0;
  }
  return value;
};
function Companion_10() {
}
protoOf(Companion_10).u = function (rangeStart, rangeEnd, step) {
  return new IntProgression(rangeStart, rangeEnd, step);
};
var Companion_instance_10;
function Companion_getInstance_10() {
  return Companion_instance_10;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.td_1 = start;
  this.ud_1 = getProgressionLastElement(start, endInclusive, step);
  this.vd_1 = step;
}
protoOf(IntProgression).g = function () {
  return new IntProgressionIterator(this.td_1, this.ud_1, this.vd_1);
};
protoOf(IntProgression).n = function () {
  return this.vd_1 > 0 ? this.td_1 > this.ud_1 : this.td_1 < this.ud_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.n() && other.n() || (this.td_1 === other.td_1 && this.ud_1 === other.ud_1 && this.vd_1 === other.vd_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.n() ? -1 : imul_0(31, imul_0(31, this.td_1) + this.ud_1 | 0) + this.vd_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.vd_1 > 0 ? '' + this.td_1 + '..' + this.ud_1 + ' step ' + this.vd_1 : '' + this.td_1 + ' downTo ' + this.ud_1 + ' step ' + (-this.vd_1 | 0);
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.f(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.f(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.e6(element.be_1);
      else {
        _this__u8e3s4.f(toString_1(element));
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
  if (startsWith_1(_this__u8e3s4, prefix)) {
    return substring_0(_this__u8e3s4, charSequenceLength(prefix));
  }
  return _this__u8e3s4;
}
function lines(_this__u8e3s4) {
  return toList_1(lineSequence(_this__u8e3s4));
}
function substringBefore(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_0(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, 0, index);
}
function substringBefore_0(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_1(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, 0, index);
}
function substringAfter(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_1(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, index + 1 | 0, _this__u8e3s4.length);
}
function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    var delimiter = delimiters[0];
    // Inline function 'kotlin.text.isEmpty' call
    if (!(charSequenceLength(delimiter) === 0)) {
      return split_1(_this__u8e3s4, delimiter, ignoreCase, limit);
    }
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$3 = substring_1(_this__u8e3s4, item);
    destination.e(tmp$ret$3);
  }
  return destination;
}
function split_0(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    return split_1(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy_0(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = substring_1(_this__u8e3s4, item);
    destination.e(tmp$ret$2);
  }
  return destination;
}
function get_lastIndex_1(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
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
function startsWith_1(_this__u8e3s4, prefix, ignoreCase) {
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
    return startsWith_0(_this__u8e3s4, prefix);
  else {
    return regionMatchesImpl(_this__u8e3s4, 0, prefix, 0, charSequenceLength(prefix), ignoreCase);
  }
}
function trim(_this__u8e3s4) {
  // Inline function 'kotlin.text.trim' call
  var startIndex = 0;
  var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
  var startFound = false;
  $l$loop: while (startIndex <= endIndex) {
    var index = !startFound ? startIndex : endIndex;
    var p0 = charSequenceGet(_this__u8e3s4, index);
    var match = isWhitespace(p0);
    if (!startFound) {
      if (!match)
        startFound = true;
      else
        startIndex = startIndex + 1 | 0;
    } else {
      if (!match)
        break $l$loop;
      else
        endIndex = endIndex - 1 | 0;
    }
  }
  return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
}
function lineSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function indexOf_0(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_2(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function indexOf_1(_this__u8e3s4, char, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    // Inline function 'kotlin.charArrayOf' call
    var tmp$ret$0 = charArrayOf([char]);
    tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(str, startIndex);
  }
  return tmp;
}
function split_1(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  if (nextIndex === -1 || limit === 1) {
    return listOf(toString_1(_this__u8e3s4));
  }
  var isLimited = limit > 0;
  var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
  $l$loop: do {
    var tmp2 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex = nextIndex;
    var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
    result.e(tmp$ret$0);
    currentOffset = nextIndex + delimiter.length | 0;
    if (isLimited && result.j() === (limit - 1 | 0))
      break $l$loop;
    nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  }
   while (!(nextIndex === -1));
  var tmp2_0 = currentOffset;
  // Inline function 'kotlin.text.substring' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
  result.e(tmp$ret$1);
  return result;
}
function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  var delimitersList = asList(delimiters);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
}
function substring_1(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.sd(), range.wd() + 1 | 0));
}
function rangesDelimitedBy_0(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda_0(delimiters, ignoreCase));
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
function State() {
  this.ce_1 = 0;
  this.de_1 = 1;
  this.ee_1 = 2;
}
var State_instance;
function State_getInstance() {
  return State_instance;
}
function LinesIterator(string) {
  this.fe_1 = string;
  this.ge_1 = 0;
  this.he_1 = 0;
  this.ie_1 = 0;
  this.je_1 = 0;
}
protoOf(LinesIterator).h = function () {
  if (!(this.ge_1 === 0)) {
    return this.ge_1 === 1;
  }
  if (this.je_1 < 0) {
    this.ge_1 = 2;
    return false;
  }
  var _delimiterLength = -1;
  var _delimiterStartIndex = charSequenceLength(this.fe_1);
  var inductionVariable = this.he_1;
  var last = charSequenceLength(this.fe_1);
  if (inductionVariable < last)
    $l$loop: do {
      var idx = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var c = charSequenceGet(this.fe_1, idx);
      if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
        _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.fe_1) && charSequenceGet(this.fe_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
        _delimiterStartIndex = idx;
        break $l$loop;
      }
    }
     while (inductionVariable < last);
  this.ge_1 = 1;
  this.je_1 = _delimiterLength;
  this.ie_1 = _delimiterStartIndex;
  return true;
};
protoOf(LinesIterator).i = function () {
  if (!this.h()) {
    throw NoSuchElementException_init_$Create$();
  }
  this.ge_1 = 0;
  var lastIndex = this.ie_1;
  var firstIndex = this.he_1;
  this.he_1 = this.ie_1 + this.je_1 | 0;
  // Inline function 'kotlin.text.substring' call
  var this_0 = this.fe_1;
  return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
};
function indexOf_2(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.td_1;
    var last_0 = indices.ud_1;
    var step = indices.vd_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.td_1;
    var last_1 = indices.ud_1;
    var step_0 = indices.vd_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
          return index_0;
      }
       while (!(index_0 === last_1));
  }
  return -1;
}
function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (!ignoreCase && chars.length === 1) {
    tmp = typeof _this__u8e3s4 === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var char = single(chars);
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.indexOf(str, startIndex);
  }
  var inductionVariable = coerceAtLeast(startIndex, 0);
  var last = get_lastIndex_1(_this__u8e3s4);
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var charAtIndex = charSequenceGet(_this__u8e3s4, index);
      var tmp$ret$3;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable_0 = 0;
        var last_0 = chars.length;
        while (inductionVariable_0 < last_0) {
          var element = chars[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals_0(element, charAtIndex, ignoreCase)) {
            tmp$ret$3 = true;
            break $l$block;
          }
        }
        tmp$ret$3 = false;
      }
      if (tmp$ret$3)
        return index;
    }
     while (!(index === last));
  return -1;
}
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.require' call
  if (!(limit >= 0)) {
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function calcNext_0($this) {
  if ($this.me_1 < 0) {
    $this.ke_1 = 0;
    $this.ne_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.pe_1.se_1 > 0) {
      $this.oe_1 = $this.oe_1 + 1 | 0;
      tmp_0 = $this.oe_1 >= $this.pe_1.se_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.me_1 > charSequenceLength($this.pe_1.qe_1);
    }
    if (tmp) {
      $this.ne_1 = numberRangeToNumber($this.le_1, get_lastIndex_1($this.pe_1.qe_1));
      $this.me_1 = -1;
    } else {
      var match = $this.pe_1.te_1($this.pe_1.qe_1, $this.me_1);
      if (match == null) {
        $this.ne_1 = numberRangeToNumber($this.le_1, get_lastIndex_1($this.pe_1.qe_1));
        $this.me_1 = -1;
      } else {
        var index = match.va();
        var length = match.wa();
        $this.ne_1 = until($this.le_1, index);
        $this.le_1 = index + length | 0;
        $this.me_1 = $this.le_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.ke_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.pe_1 = this$0;
  this.ke_1 = -1;
  this.le_1 = coerceIn_0(this$0.re_1, 0, charSequenceLength(this$0.qe_1));
  this.me_1 = this.le_1;
  this.ne_1 = null;
  this.oe_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).i = function () {
  if (this.ke_1 === -1) {
    calcNext_0(this);
  }
  if (this.ke_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.ne_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.ne_1 = null;
  this.ke_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).h = function () {
  if (this.ke_1 === -1) {
    calcNext_0(this);
  }
  return this.ke_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.qe_1 = input;
  this.re_1 = startIndex;
  this.se_1 = limit;
  this.te_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).g = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
  if (!ignoreCase && strings.j() === 1) {
    var string = single_0(strings);
    var index = !last ? indexOf_0(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
    return index < 0 ? null : to(index, string);
  }
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), 0);
  if (typeof _this__u8e3s4 === 'string') {
    var inductionVariable = indices.td_1;
    var last_0 = indices.ud_1;
    var step = indices.vd_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = strings.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
              tmp$ret$0 = element;
              break $l$block;
            }
          }
          tmp$ret$0 = null;
        }
        var matchingString = tmp$ret$0;
        if (!(matchingString == null))
          return to(index_0, matchingString);
      }
       while (!(index_0 === last_0));
  } else {
    var inductionVariable_0 = indices.td_1;
    var last_1 = indices.ud_1;
    var step_0 = indices.vd_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_0 = strings.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
              tmp$ret$2 = element_0;
              break $l$block_0;
            }
          }
          tmp$ret$2 = null;
        }
        var matchingString_0 = tmp$ret$2;
        if (!(matchingString_0 == null))
          return to(index_1, matchingString_0);
      }
       while (!(index_1 === last_1));
  }
  return null;
}
function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_2(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
  } else {
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
  }
  return tmp;
}
function lineSequence$$inlined$Sequence$1($this_lineSequence) {
  this.ue_1 = $this_lineSequence;
}
protoOf(lineSequence$$inlined$Sequence$1).g = function () {
  return new LinesIterator(this.ue_1);
};
function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    var tmp0_safe_receiver = findAnyOf($this$DelimitedRangesSequence, $delimitersList, currentIndex, $ignoreCase, false);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = to(tmp0_safe_receiver.ta_1, tmp0_safe_receiver.ua_1.length);
    }
    return tmp;
  };
}
function rangesDelimitedBy$lambda_0($delimiters, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    // Inline function 'kotlin.let' call
    var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
    return it < 0 ? null : to(it, 1);
  };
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
  this.ve_1 = initializer;
  this.we_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).b1 = function () {
  if (this.we_1 === UNINITIALIZED_VALUE_instance) {
    this.we_1 = ensureNotNull(this.ve_1)();
    this.ve_1 = null;
  }
  return this.we_1;
};
protoOf(UnsafeLazyImpl).xe = function () {
  return !(this.we_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.xe() ? toString_0(this.b1()) : 'Lazy value not initialized yet.';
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
function _Result___init__impl__xyqfz8(value) {
  return value;
}
function _Result___get_value__impl__bjfvqg($this) {
  return $this;
}
function _Result___get_isFailure__impl__jpiriv($this) {
  var tmp = _Result___get_value__impl__bjfvqg($this);
  return tmp instanceof Failure;
}
function Result__exceptionOrNull_impl_p6xea9($this) {
  var tmp;
  if (_Result___get_value__impl__bjfvqg($this) instanceof Failure) {
    tmp = _Result___get_value__impl__bjfvqg($this).ye_1;
  } else {
    tmp = null;
  }
  return tmp;
}
function Companion_11() {
}
var Companion_instance_11;
function Companion_getInstance_11() {
  return Companion_instance_11;
}
function Failure(exception) {
  this.ye_1 = exception;
}
protoOf(Failure).equals = function (other) {
  var tmp;
  if (other instanceof Failure) {
    tmp = equals(this.ye_1, other.ye_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Failure).hashCode = function () {
  return hashCode_0(this.ye_1);
};
protoOf(Failure).toString = function () {
  return 'Failure(' + this.ye_1.toString() + ')';
};
function throwOnFailure(_this__u8e3s4) {
  var tmp = _Result___get_value__impl__bjfvqg(_this__u8e3s4);
  if (tmp instanceof Failure)
    throw _Result___get_value__impl__bjfvqg(_this__u8e3s4).ye_1;
}
function createFailure(exception) {
  return new Failure(exception);
}
function NotImplementedError(message) {
  message = message === VOID ? 'An operation is not implemented.' : message;
  Error_init_$Init$_0(message, this);
  captureStack(this, NotImplementedError);
}
function Pair(first, second) {
  this.ta_1 = first;
  this.ua_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.ta_1) + ', ' + toString_0(this.ua_1) + ')';
};
protoOf(Pair).va = function () {
  return this.ta_1;
};
protoOf(Pair).wa = function () {
  return this.ua_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.ta_1 == null ? 0 : hashCode_0(this.ta_1);
  result = imul_0(result, 31) + (this.ua_1 == null ? 0 : hashCode_0(this.ua_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.ta_1, other.ta_1))
    return false;
  if (!equals(this.ua_1, other.ua_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function Triple(first, second, third) {
  this.ze_1 = first;
  this.af_1 = second;
  this.bf_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.ze_1) + ', ' + toString_0(this.af_1) + ', ' + toString_0(this.bf_1) + ')';
};
protoOf(Triple).va = function () {
  return this.ze_1;
};
protoOf(Triple).wa = function () {
  return this.af_1;
};
protoOf(Triple).cf = function () {
  return this.bf_1;
};
protoOf(Triple).hashCode = function () {
  var result = this.ze_1 == null ? 0 : hashCode_0(this.ze_1);
  result = imul_0(result, 31) + (this.af_1 == null ? 0 : hashCode_0(this.af_1)) | 0;
  result = imul_0(result, 31) + (this.bf_1 == null ? 0 : hashCode_0(this.bf_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  if (!equals(this.ze_1, other.ze_1))
    return false;
  if (!equals(this.af_1, other.af_1))
    return false;
  if (!equals(this.bf_1, other.bf_1))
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
  this.jf_1 = $this_elementDescriptors;
  this.if_1 = $this_elementDescriptors.ff();
}
protoOf(elementDescriptors$1).h = function () {
  return this.if_1 > 0;
};
protoOf(elementDescriptors$1).i = function () {
  var tmp = this.jf_1.ff();
  var _unary__edvuaz = this.if_1;
  this.if_1 = _unary__edvuaz - 1 | 0;
  return this.jf_1.hf(tmp - _unary__edvuaz | 0);
};
function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
  this.kf_1 = $this_elementDescriptors;
}
protoOf(elementDescriptors$$inlined$Iterable$1).g = function () {
  return new elementDescriptors$1(this.kf_1);
};
function elementNames$1($this_elementNames) {
  this.mf_1 = $this_elementNames;
  this.lf_1 = $this_elementNames.ff();
}
protoOf(elementNames$1).h = function () {
  return this.lf_1 > 0;
};
protoOf(elementNames$1).i = function () {
  var tmp = this.mf_1.ff();
  var _unary__edvuaz = this.lf_1;
  this.lf_1 = _unary__edvuaz - 1 | 0;
  return this.mf_1.gf(tmp - _unary__edvuaz | 0);
};
function elementNames$$inlined$Iterable$1($this_elementNames) {
  this.nf_1 = $this_elementNames;
}
protoOf(elementNames$$inlined$Iterable$1).g = function () {
  return new elementNames$1(this.nf_1);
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
  return new SerialDescriptorImpl(serialName, kind, sdBuilder.rf_1.j(), toList(typeParameters), sdBuilder);
}
function ClassSerialDescriptorBuilder(serialName) {
  this.of_1 = serialName;
  this.pf_1 = false;
  this.qf_1 = emptyList();
  this.rf_1 = ArrayList_init_$Create$();
  this.sf_1 = HashSet_init_$Create$();
  this.tf_1 = ArrayList_init_$Create$();
  this.uf_1 = ArrayList_init_$Create$();
  this.vf_1 = ArrayList_init_$Create$();
}
function _get__hashCode__tgwhef($this) {
  var tmp0 = $this.hg_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$_get__hashCode_$ref_2v7wzp(), null);
  return tmp0.b1();
}
function SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
  return function () {
    return hashCodeImpl(this$0, this$0.gg_1);
  };
}
function SerialDescriptorImpl$_get__hashCode_$ref_2v7wzp() {
  return function (p0) {
    return _get__hashCode__tgwhef(p0);
  };
}
function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
  this.wf_1 = serialName;
  this.xf_1 = kind;
  this.yf_1 = elementsCount;
  this.zf_1 = builder.qf_1;
  this.ag_1 = toHashSet(builder.rf_1);
  var tmp = this;
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_0 = builder.rf_1;
  tmp.bg_1 = copyToArray(this_0);
  this.cg_1 = compactArray(builder.tf_1);
  var tmp_0 = this;
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_1 = builder.uf_1;
  tmp_0.dg_1 = copyToArray(this_1);
  this.eg_1 = toBooleanArray(builder.vf_1);
  var tmp_1 = this;
  // Inline function 'kotlin.collections.map' call
  var this_2 = withIndex(this.bg_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s = this_2.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$4 = to(item.la_1, item.ka_1);
    destination.e(tmp$ret$4);
  }
  tmp_1.fg_1 = toMap(destination);
  this.gg_1 = compactArray(typeParameters);
  var tmp_2 = this;
  tmp_2.hg_1 = lazy_0(SerialDescriptorImpl$_hashCode$delegate$lambda(this));
}
protoOf(SerialDescriptorImpl).df = function () {
  return this.wf_1;
};
protoOf(SerialDescriptorImpl).ef = function () {
  return this.xf_1;
};
protoOf(SerialDescriptorImpl).ff = function () {
  return this.yf_1;
};
protoOf(SerialDescriptorImpl).ig = function () {
  return this.ag_1;
};
protoOf(SerialDescriptorImpl).gf = function (index) {
  return getChecked(this.bg_1, index);
};
protoOf(SerialDescriptorImpl).hf = function (index) {
  return getChecked(this.cg_1, index);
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
    if (!(this.df() === other.df())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!contentEquals(this.gg_1, other.gg_1)) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!(this.ff() === other.ff())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    var inductionVariable = 0;
    var last = this.ff();
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(this.hf(index).df() === other.hf(index).df())) {
          tmp$ret$0 = false;
          break $l$block_5;
        }
        if (!equals(this.hf(index).ef(), other.hf(index).ef())) {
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
  return ensureNotNull(getKClassFromExpression(this).r7());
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
protoOf(ArrayListClassDesc).df = function () {
  return 'kotlin.collections.ArrayList';
};
function ListLikeDescriptor(elementDescriptor) {
  this.lg_1 = elementDescriptor;
  this.mg_1 = 1;
}
protoOf(ListLikeDescriptor).ef = function () {
  return LIST_getInstance();
};
protoOf(ListLikeDescriptor).ff = function () {
  return this.mg_1;
};
protoOf(ListLikeDescriptor).gf = function (index) {
  return index.toString();
};
protoOf(ListLikeDescriptor).hf = function (index) {
  // Inline function 'kotlin.require' call
  if (!(index >= 0)) {
    var message = 'Illegal index ' + index + ', ' + this.df() + ' expects only non-negative indices';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return this.lg_1;
};
protoOf(ListLikeDescriptor).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof ListLikeDescriptor))
    return false;
  if (equals(this.lg_1, other.lg_1) && this.df() === other.df())
    return true;
  return false;
};
protoOf(ListLikeDescriptor).hashCode = function () {
  return imul_0(hashCode_0(this.lg_1), 31) + getStringHashCode(this.df()) | 0;
};
protoOf(ListLikeDescriptor).toString = function () {
  return this.df() + '(' + toString_1(this.lg_1) + ')';
};
function ArrayListSerializer(element) {
  CollectionSerializer.call(this, element);
  this.og_1 = new ArrayListClassDesc(element.pg());
}
protoOf(ArrayListSerializer).pg = function () {
  return this.og_1;
};
function CollectionSerializer(element) {
  CollectionLikeSerializer.call(this, element);
}
function CollectionLikeSerializer(elementSerializer) {
  AbstractCollectionSerializer.call(this);
  this.qg_1 = elementSerializer;
}
function AbstractCollectionSerializer() {
}
function createSimpleEnumSerializer(serialName, values) {
  return new EnumSerializer(serialName, values);
}
function createUnmarkedDescriptor($this, serialName) {
  var d = new EnumDescriptor(serialName, $this.rg_1.length);
  // Inline function 'kotlin.collections.forEach' call
  var indexedObject = $this.rg_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    d.gh(element.i1_1);
  }
  return d;
}
function EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
  return function () {
    var tmp0_elvis_lhs = this$0.sg_1;
    return tmp0_elvis_lhs == null ? createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
  };
}
function EnumSerializer$_get_descriptor_$ref_j67dlw() {
  return function (p0) {
    return p0.pg();
  };
}
function EnumSerializer(serialName, values) {
  this.rg_1 = values;
  this.sg_1 = null;
  var tmp = this;
  tmp.tg_1 = lazy_0(EnumSerializer$descriptor$delegate$lambda(this, serialName));
}
protoOf(EnumSerializer).pg = function () {
  var tmp0 = this.tg_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$_get_descriptor_$ref_j67dlw(), null);
  return tmp0.b1();
};
protoOf(EnumSerializer).toString = function () {
  return 'kotlinx.serialization.internal.EnumSerializer<' + this.pg().df() + '>';
};
function _get_elementDescriptors__y23q9p($this) {
  var tmp0 = $this.uh_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$_get_elementDescriptors_$ref_5lvk4a(), null);
  return tmp0.b1();
}
function EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
  return function () {
    var tmp = 0;
    var tmp_0 = $elementsCount;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.gf(tmp_2), OBJECT_getInstance(), []);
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
  this.th_1 = ENUM_getInstance();
  var tmp = this;
  tmp.uh_1 = lazy_0(EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
}
protoOf(EnumDescriptor).ef = function () {
  return this.th_1;
};
protoOf(EnumDescriptor).hf = function (index) {
  return getChecked(_get_elementDescriptors__y23q9p(this), index);
};
protoOf(EnumDescriptor).equals = function (other) {
  if (this === other)
    return true;
  if (other == null)
    return false;
  if (!isInterface(other, SerialDescriptor))
    return false;
  if (!(other.ef() === ENUM_getInstance()))
    return false;
  if (!(this.df() === other.df()))
    return false;
  if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
    return false;
  return true;
};
protoOf(EnumDescriptor).toString = function () {
  return joinToString_0(get_elementNames(this), ', ', this.df() + '(', ')');
};
protoOf(EnumDescriptor).hashCode = function () {
  var result = getStringHashCode(this.df());
  // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
  // Inline function 'kotlin.collections.fold' call
  var accumulator = 1;
  var _iterator__ex2g4s = get_elementNames(this).g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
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
    return _this__u8e3s4.ig();
  var result = HashSet_init_$Create$_0(_this__u8e3s4.ff());
  var inductionVariable = 0;
  var last = _this__u8e3s4.ff();
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = _this__u8e3s4.gf(i);
      result.e(element);
    }
     while (inductionVariable < last);
  return result;
}
function compactArray(_this__u8e3s4) {
  _init_properties_Platform_common_kt__3qzecs();
  // Inline function 'kotlin.takeUnless' call
  var tmp;
  // Inline function 'kotlin.collections.isNullOrEmpty' call
  if (!(_this__u8e3s4 == null || _this__u8e3s4.n())) {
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
  var result = getStringHashCode(_this__u8e3s4.df());
  result = imul_0(31, result) + contentHashCode(typeParams) | 0;
  var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
  // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
  // Inline function 'kotlin.collections.fold' call
  var accumulator = 1;
  var _iterator__ex2g4s = elementDescriptors.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var hash = accumulator;
    var tmp = imul_0(31, hash);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = element.df();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  var namesHash = accumulator;
  // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
  // Inline function 'kotlin.collections.fold' call
  var accumulator_0 = 1;
  var _iterator__ex2g4s_0 = elementDescriptors.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    var hash_0 = accumulator_0;
    var tmp_0 = imul_0(31, hash_0);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = element_0.ef();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
  }
  var kindHash = accumulator_0;
  result = imul_0(31, result) + namesHash | 0;
  result = imul_0(31, result) + kindHash | 0;
  return result;
}
function toStringImpl_0(_this__u8e3s4) {
  var tmp = until(0, _this__u8e3s4.ff());
  var tmp_0 = _this__u8e3s4.df() + '(';
  return joinToString_0(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
}
function _get_childSerializers__7vnyfa($this) {
  var tmp0 = $this.dh_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_e7suca(), null);
  return tmp0.b1();
}
function _get__hashCode__tgwhef_0($this) {
  var tmp0 = $this.fh_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$_get__hashCode_$ref_cmj4vz(), null);
  return tmp0.b1();
}
function buildIndices($this) {
  var indices = HashMap_init_$Create$();
  var inductionVariable = 0;
  var last = $this.yg_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.set' call
      var key = $this.yg_1[i];
      indices.b3(key, i);
    }
     while (inductionVariable <= last);
  return indices;
}
function PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.vg_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.xh();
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
    var tmp0_safe_receiver = this$0.vg_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.yh();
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
        var tmp$ret$2 = item.pg();
        destination.e(tmp$ret$2);
      }
      tmp = destination;
    }
    return compactArray(tmp);
  };
}
function PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_jk3pka() {
  return function (p0) {
    return p0.vh();
  };
}
function PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
  return function () {
    return hashCodeImpl(this$0, this$0.vh());
  };
}
function PluginGeneratedSerialDescriptor$_get__hashCode_$ref_cmj4vz() {
  return function (p0) {
    return _get__hashCode__tgwhef_0(p0);
  };
}
function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
  generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
  this.ug_1 = serialName;
  this.vg_1 = generatedSerializer;
  this.wg_1 = elementsCount;
  this.xg_1 = -1;
  var tmp = this;
  var tmp_0 = 0;
  var tmp_1 = this.wg_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_2 = Array(tmp_1);
  while (tmp_0 < tmp_1) {
    tmp_2[tmp_0] = '[UNINITIALIZED]';
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.yg_1 = tmp_2;
  var tmp_3 = this;
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.wg_1;
  tmp_3.zg_1 = Array(size);
  this.ah_1 = null;
  this.bh_1 = booleanArray(this.wg_1);
  this.ch_1 = emptyMap();
  var tmp_4 = this;
  var tmp_5 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp_4.dh_1 = lazy(tmp_5, PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
  var tmp_6 = this;
  var tmp_7 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp_6.eh_1 = lazy(tmp_7, PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
  var tmp_8 = this;
  var tmp_9 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp_8.fh_1 = lazy(tmp_9, PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
}
protoOf(PluginGeneratedSerialDescriptor).df = function () {
  return this.ug_1;
};
protoOf(PluginGeneratedSerialDescriptor).ff = function () {
  return this.wg_1;
};
protoOf(PluginGeneratedSerialDescriptor).ef = function () {
  return CLASS_getInstance();
};
protoOf(PluginGeneratedSerialDescriptor).ig = function () {
  return this.ch_1.f1();
};
protoOf(PluginGeneratedSerialDescriptor).vh = function () {
  var tmp0 = this.eh_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_jk3pka(), null);
  return tmp0.b1();
};
protoOf(PluginGeneratedSerialDescriptor).wh = function (name, isOptional) {
  this.xg_1 = this.xg_1 + 1 | 0;
  this.yg_1[this.xg_1] = name;
  this.bh_1[this.xg_1] = isOptional;
  this.zg_1[this.xg_1] = null;
  if (this.xg_1 === (this.wg_1 - 1 | 0)) {
    this.ch_1 = buildIndices(this);
  }
};
protoOf(PluginGeneratedSerialDescriptor).gh = function (name, isOptional, $super) {
  isOptional = isOptional === VOID ? false : isOptional;
  var tmp;
  if ($super === VOID) {
    this.wh(name, isOptional);
    tmp = Unit_instance;
  } else {
    tmp = $super.wh.call(this, name, isOptional);
  }
  return tmp;
};
protoOf(PluginGeneratedSerialDescriptor).hf = function (index) {
  return getChecked(_get_childSerializers__7vnyfa(this), index).pg();
};
protoOf(PluginGeneratedSerialDescriptor).gf = function (index) {
  return getChecked(this.yg_1, index);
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
    if (!(this.df() === other.df())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!contentEquals(this.vh(), other.vh())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    if (!(this.ff() === other.ff())) {
      tmp$ret$0 = false;
      break $l$block_5;
    }
    var inductionVariable = 0;
    var last = this.ff();
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(this.hf(index).df() === other.hf(index).df())) {
          tmp$ret$0 = false;
          break $l$block_5;
        }
        if (!equals(this.hf(index).ef(), other.hf(index).ef())) {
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
    return $this_toStringImpl.gf(i) + ': ' + $this_toStringImpl.hf(i).df();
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
  this.zh_1 = new PrimitiveSerialDescriptor('kotlin.String', STRING_getInstance());
}
protoOf(StringSerializer).pg = function () {
  return this.zh_1;
};
var StringSerializer_instance;
function StringSerializer_getInstance() {
  if (StringSerializer_instance == null)
    new StringSerializer();
  return StringSerializer_instance;
}
function DoubleSerializer() {
  DoubleSerializer_instance = this;
  this.ai_1 = new PrimitiveSerialDescriptor('kotlin.Double', DOUBLE_getInstance());
}
protoOf(DoubleSerializer).pg = function () {
  return this.ai_1;
};
var DoubleSerializer_instance;
function DoubleSerializer_getInstance() {
  if (DoubleSerializer_instance == null)
    new DoubleSerializer();
  return DoubleSerializer_instance;
}
function IntSerializer() {
  IntSerializer_instance = this;
  this.bi_1 = new PrimitiveSerialDescriptor('kotlin.Int', INT_getInstance());
}
protoOf(IntSerializer).pg = function () {
  return this.bi_1;
};
var IntSerializer_instance;
function IntSerializer_getInstance() {
  if (IntSerializer_instance == null)
    new IntSerializer();
  return IntSerializer_instance;
}
function BooleanSerializer() {
  BooleanSerializer_instance = this;
  this.ci_1 = new PrimitiveSerialDescriptor('kotlin.Boolean', BOOLEAN_getInstance());
}
protoOf(BooleanSerializer).pg = function () {
  return this.ci_1;
};
var BooleanSerializer_instance;
function BooleanSerializer_getInstance() {
  if (BooleanSerializer_instance == null)
    new BooleanSerializer();
  return BooleanSerializer_instance;
}
function error($this) {
  throw IllegalStateException_init_$Create$_0('Primitive descriptor ' + $this.di_1 + ' does not have elements');
}
function PrimitiveSerialDescriptor(serialName, kind) {
  this.di_1 = serialName;
  this.ei_1 = kind;
}
protoOf(PrimitiveSerialDescriptor).df = function () {
  return this.di_1;
};
protoOf(PrimitiveSerialDescriptor).ef = function () {
  return this.ei_1;
};
protoOf(PrimitiveSerialDescriptor).ff = function () {
  return 0;
};
protoOf(PrimitiveSerialDescriptor).gf = function (index) {
  error(this);
};
protoOf(PrimitiveSerialDescriptor).hf = function (index) {
  error(this);
};
protoOf(PrimitiveSerialDescriptor).toString = function () {
  return 'PrimitiveDescriptor(' + this.di_1 + ')';
};
protoOf(PrimitiveSerialDescriptor).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PrimitiveSerialDescriptor))
    return false;
  if (this.di_1 === other.di_1 && equals(this.ei_1, other.ei_1))
    return true;
  return false;
};
protoOf(PrimitiveSerialDescriptor).hashCode = function () {
  return getStringHashCode(this.di_1) + imul_0(31, this.ei_1.hashCode()) | 0;
};
function SerializableWith() {
}
function getChecked(_this__u8e3s4, index) {
  if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
    throw IndexOutOfBoundsException_init_$Create$_0('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
  return _this__u8e3s4[index];
}
function get_openings() {
  _init_properties_WebApi_kt__6t4sxm();
  return openings;
}
var openings;
function planPanels(input) {
  _init_properties_WebApi_kt__6t4sxm();
  var sheet = input.sheet;
  var stock = new SheetStock('sheet', num(sheet.length), num(sheet.width), VOID, VOID, sheet.grain == true ? Grain_ALONG_LENGTH_getInstance() : Grain_NONE_getInstance());
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = list(input.parts);
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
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
    destination.e(tmp$ret$2);
  }
  var parts = destination;
  var tmp_6 = num(input.kerf, 3.2);
  var tmp_7 = Companion_instance_14.fi(num(input.trim));
  var tmp_8 = num(input.minOffcutLength, 200.0);
  var tmp_9 = num(input.minOffcutWidth, 100.0);
  var tmp_10 = input.thorough == true ? Effort_THOROUGH_getInstance() : Effort_NORMAL_getInstance();
  var tmp0_subject = input.firstCut;
  var settings = new PanelSettings(tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, VOID, tmp0_subject == 'length' ? CutDirection_ALONG_LENGTH_getInstance() : tmp0_subject == 'width' ? CutDirection_ALONG_WIDTH_getInstance() : null, input.priority == 'cuts' ? Priority_FEWEST_CUTS_getInstance() : Priority_LEAST_WASTE_getInstance());
  var result = PanelOptimizer_instance.gi(listOf(stock), parts, settings);
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(parts, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = parts.g();
  while (_iterator__ex2g4s_0.h()) {
    var element = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element.hi_1, element.li_1);
    destination_0.b3(pair.ta_1, pair.ua_1);
  }
  var labels = destination_0;
  var out = obj();
  out.sheetCount = result.xi();
  out.utilization = result.yi();
  out.totalArea = result.zi();
  out.usedArea = result.aj();
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s_1 = result.bj().g();
  while (_iterator__ex2g4s_1.h()) {
    var element_0 = _iterator__ex2g4s_1.i();
    var tmp_11 = sum;
    sum = tmp_11 + element_0.gj();
  }
  out.offcutArea = sum;
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var _iterator__ex2g4s_2 = result.ui_1.g();
  while (_iterator__ex2g4s_2.h()) {
    var element_1 = _iterator__ex2g4s_2.i();
    var tmp_12 = sum_0;
    sum_0 = tmp_12 + element_1.jj_1.j() | 0;
  }
  out.cutCount = sum_0;
  out.cutLength = result.lj();
  // Inline function 'kotlin.collections.map' call
  var this_1 = result.ui_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_3 = this_1.g();
  while (_iterator__ex2g4s_3.h()) {
    var item_0 = _iterator__ex2g4s_3.i();
    var o = obj();
    o.length = item_0.hj_1.nj_1;
    o.width = item_0.hj_1.oj_1;
    o.utilization = item_0.yi();
    // Inline function 'kotlin.collections.sumOf' call
    var sum_1 = 0;
    var _iterator__ex2g4s_4 = item_0.kj_1.g();
    while (_iterator__ex2g4s_4.h()) {
      var element_2 = _iterator__ex2g4s_4.i();
      var tmp_13 = sum_1;
      sum_1 = tmp_13 + element_2.gj();
    }
    o.offcutArea = sum_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = item_0.ij_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_5 = this_2.g();
    while (_iterator__ex2g4s_5.h()) {
      var item_1 = _iterator__ex2g4s_5.i();
      var q = obj();
      q.part = toInt(removePrefix(item_1.uj_1, 'p'));
      q.label = item_1.vj_1;
      q.x = item_1.wj_1;
      q.y = item_1.xj_1;
      q.length = item_1.yj_1;
      q.width = item_1.zj_1;
      q.rotated = item_1.ak_1;
      destination_2.e(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.placements = copyToArray(destination_2);
    // Inline function 'kotlin.collections.map' call
    var this_3 = item_0.kj_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s_6 = this_3.g();
    while (_iterator__ex2g4s_6.h()) {
      var item_2 = _iterator__ex2g4s_6.i();
      var q_0 = obj();
      q_0.x = item_2.cj_1;
      q_0.y = item_2.dj_1;
      q_0.length = item_2.ej_1;
      q_0.width = item_2.fj_1;
      destination_3.e(q_0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.offcuts = copyToArray(destination_3);
    // Inline function 'kotlin.collections.map' call
    var this_4 = item_0.jj_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var _iterator__ex2g4s_7 = this_4.g();
    while (_iterator__ex2g4s_7.h()) {
      var item_3 = _iterator__ex2g4s_7.i();
      var q_1 = obj();
      q_1.order = item_3.gk_1;
      q_1.alongLength = item_3.hk_1.equals(CutDirection_ALONG_LENGTH_getInstance());
      q_1.position = item_3.ik_1;
      q_1.from = item_3.jk_1;
      q_1.to = item_3.kk_1;
      destination_4.e(q_1);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.cuts = copyToArray(destination_4);
    destination_1.e(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.sheets = copyToArray(destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_5 = result.vi_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
  var _iterator__ex2g4s_8 = this_5.g();
  while (_iterator__ex2g4s_8.h()) {
    var item_4 = _iterator__ex2g4s_8.i();
    var q_2 = obj();
    var tmp0_elvis_lhs = labels.e1(item_4.pk_1);
    q_2.label = tmp0_elvis_lhs == null ? item_4.qk_1 : tmp0_elvis_lhs;
    q_2.count = item_4.rk_1;
    q_2.reason = item_4.sk_1.i1_1;
    destination_5.e(q_2);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.unplaced = copyToArray(destination_5);
  return out;
}
function planBars(input) {
  _init_properties_WebApi_kt__6t4sxm();
  var stock = new BarStock('bar', num(input.stock.length));
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = list(input.parts);
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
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
    destination.e(tmp$ret$2);
  }
  var parts = destination;
  var trim = num(input.trim);
  var settings = new LinearSettings(num(input.kerf, 3.2), trim, trim, num(input.minOffcutLength, 300.0));
  var result = LinearOptimizer_instance.vk(listOf(stock), parts, settings);
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(parts, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = parts.g();
  while (_iterator__ex2g4s_0.h()) {
    var element = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element.wk_1, element.zk_1);
    destination_0.b3(pair.ta_1, pair.ua_1);
  }
  var labels = destination_0;
  var out = obj();
  out.barCount = result.dl();
  out.utilization = result.yi();
  out.totalLength = result.el();
  out.usedLength = result.fl();
  // Inline function 'kotlin.collections.map' call
  var this_1 = result.bl_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_1 = this_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var item_0 = _iterator__ex2g4s_1.i();
    var o = obj();
    o.length = item_0.ml_1.hl_1;
    o.utilization = item_0.yi();
    o.leftover = item_0.pl_1;
    o.reusableOffcut = item_0.ql_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = item_0.nl_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_2 = this_2.g();
    while (_iterator__ex2g4s_2.h()) {
      var item_1 = _iterator__ex2g4s_2.i();
      var q = obj();
      q.part = toInt(removePrefix(item_1.rl_1, 'p'));
      q.label = item_1.sl_1;
      q.start = item_1.tl_1;
      q.length = item_1.ul_1;
      destination_2.e(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.pieces = copyToArray(destination_2);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_3 = item_0.ol_1;
    o.cuts = copyToArray(this_3);
    destination_1.e(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.bars = copyToArray(destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_4 = result.cl_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
  var _iterator__ex2g4s_3 = this_4.g();
  while (_iterator__ex2g4s_3.h()) {
    var item_2 = _iterator__ex2g4s_3.i();
    var q_0 = obj();
    var tmp0_elvis_lhs = labels.e1(item_2.pk_1);
    q_0.label = tmp0_elvis_lhs == null ? item_2.qk_1 : tmp0_elvis_lhs;
    q_0.count = item_2.rk_1;
    q_0.reason = item_2.sk_1.i1_1;
    destination_3.e(q_0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.unplaced = copyToArray(destination_3);
  return out;
}
function planTiles(input) {
  _init_properties_WebApi_kt__6t4sxm();
  var w = num(input.width);
  var h = num(input.height);
  var nw = num(input.notchW);
  var nh = num(input.notchH);
  var tmp;
  if (nw > 0 && nh > 0 && nw < w && nh < h) {
    tmp = Companion_instance_30.wl(w, h, nw, nh);
  } else {
    tmp = Companion_instance_30.vl(w, h);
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
  var layout = Planner_instance.am(surface, tile, new LayoutSettings(pattern, start, num(input.kerf, 2.0)));
  // Inline function 'kotlin.takeIf' call
  var this_0 = numberToInt(num(input.perBox));
  var tmp_2;
  if (this_0 > 0) {
    tmp_2 = this_0;
  } else {
    tmp_2 = null;
  }
  var perBox = tmp_2;
  var est = Estimator_instance.bm(layout, new Materials(num(input.breakage, 5.0), perBox));
  var out = obj();
  out.areaM2 = est.cm_1;
  out.fullTiles = est.dm_1;
  out.cutTiles = est.em_1;
  out.tilesForCuts = est.fm_1;
  out.tilesNeeded = est.gm_1;
  out.tilesToBuy = est.hm_1;
  var tmp2_elvis_lhs = est.im_1;
  out.boxes = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  out.adhesiveKg = est.jm_1;
  out.groutKg = est.km_1;
  out.originX = layout.qm_1;
  out.originY = layout.rm_1;
  // Inline function 'kotlin.collections.map' call
  var this_1 = surface.tm_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s = this_1.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$4 = planTiles$rect(item);
    destination.e(tmp$ret$4);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.areas = copyToArray(destination);
  // Inline function 'kotlin.collections.map' call
  var this_2 = est.mm_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_0 = this_2.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    var o = obj();
    o.length = item_0.vm_1;
    o.width = item_0.wm_1;
    o.count = item_0.xm_1;
    o.notched = item_0.ym_1;
    destination_0.e(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.cuts = copyToArray(destination_0);
  // Inline function 'kotlin.collections.map' call
  var this_3 = take(layout.sm_1, 3000);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var _iterator__ex2g4s_1 = this_3.g();
  while (_iterator__ex2g4s_1.h()) {
    var item_1 = _iterator__ex2g4s_1.i();
    var o_0 = obj();
    o_0.tile = planTiles$rect(item_1.zm_1);
    o_0.full = item_1.bn();
    o_0.gap = item_1.cn();
    // Inline function 'kotlin.collections.map' call
    var this_4 = item_1.an_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var _iterator__ex2g4s_2 = this_4.g();
    while (_iterator__ex2g4s_2.h()) {
      var item_2 = _iterator__ex2g4s_2.i();
      var tmp$ret$15 = planTiles$rect(item_2);
      destination_2.e(tmp$ret$15);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o_0.pieces = copyToArray(destination_2);
    destination_1.e(o_0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.tiles = copyToArray(destination_1);
  out.tileCount = layout.sm_1.j();
  return out;
}
function frameSystems() {
  _init_properties_WebApi_kt__6t4sxm();
  // Inline function 'kotlin.collections.map' call
  var this_0 = Presets_getInstance().kn_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var o = obj();
    o.id = item.ln_1;
    o.name = item.mn_1;
    o.material = item.nn_1.i1_1;
    o.verified = item.sn_1;
    o.installGap = item.vn_1;
    o.weldPerEnd = item.un_1;
    // Inline function 'kotlin.collections.map' call
    var this_1 = item.tn_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_0 = this_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      var tmp$ret$5 = item_0.i1_1;
      destination_0.e(tmp$ret$5);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.cautions = copyToArray(destination_0);
    // Inline function 'kotlin.collections.map' call
    var this_2 = item.on_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_1 = this_2.g();
    while (_iterator__ex2g4s_1.h()) {
      var item_1 = _iterator__ex2g4s_1.i();
      var q = obj();
      q.key = item_1.wn_1;
      q.name = item_1.xn_1;
      q.barLength = item_1.yn_1;
      destination_1.e(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.profiles = copyToArray(destination_1);
    // Inline function 'kotlin.collections.map' call
    var this_3 = item.pn_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s_2 = this_3.g();
    while (_iterator__ex2g4s_2.h()) {
      var item_2 = _iterator__ex2g4s_2.i();
      var q_0 = obj();
      q_0.id = item_2.bo_1;
      q_0.name = item_2.co_1;
      q_0.minWidth = item_2.go_1 + 2 * item.vn_1;
      q_0.maxWidth = item_2.io_1 + 2 * item.vn_1;
      q_0.minHeight = item_2.ho_1 + 2 * item.vn_1;
      q_0.maxHeight = item_2.jo_1 + 2 * item.vn_1;
      destination_2.e(q_0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.types = copyToArray(destination_2);
    destination.e(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function planFrame(input) {
  _init_properties_WebApi_kt__6t4sxm();
  var F = FrameCalculator_instance;
  var tmp0 = Presets_getInstance().kn_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = input.system;
      if (element.ln_1 === ((!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : null)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var preset = tmp0_elvis_lhs == null ? first(Presets_getInstance().kn_1) : tmp0_elvis_lhs;
  var tmp1_installGap = coerceIn(num(input.installGap, preset.vn_1), 0.0, 100.0);
  var tmp2_weldPerEnd = coerceIn(num(input.weldPerEnd, preset.un_1), 0.0, 20.0);
  var system = preset.ko(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp2_weldPerEnd, tmp1_installGap);
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = list(input.openings);
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var _iterator__ex2g4s_0 = this_0.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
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
    var tmp$ret$4 = new Opening(tmp_0, tmp_4, tmp_5, tmp_6, tmp_7, tmp2_elvis_lhs == null ? first(system.pn_1).bo_1 : tmp2_elvis_lhs);
    destination.e(tmp$ret$4);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = destination.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_0 = _iterator__ex2g4s_1.i();
    if (element_0.no_1 > 0 && element_0.oo_1 > 0) {
      destination_0.e(element_0);
    }
  }
  var openings = destination_0;
  var cutList = F.ro(system, openings);
  var trim = coerceIn(num(input.trim), 0.0, 200.0);
  var result = F.so(system, cutList, new LinearSettings(num(input.kerf, 4.0), trim, trim));
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(openings, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_1 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_2 = openings.g();
  while (_iterator__ex2g4s_2.h()) {
    var element_1 = _iterator__ex2g4s_2.i();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element_1.lo_1, toInt(removePrefix(element_1.lo_1, 'o')));
    destination_1.b3(pair.ta_1, pair.ua_1);
  }
  var rowOf = destination_1;
  var out = obj();
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_2 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_3 = openings.g();
  while (_iterator__ex2g4s_3.h()) {
    var element_2 = _iterator__ex2g4s_3.i();
    var tmp0_0 = cutList.wo_1;
    var tmp$ret$18;
    $l$block_1: {
      // Inline function 'kotlin.collections.none' call
      var tmp_9;
      if (isInterface(tmp0_0, Collection)) {
        tmp_9 = tmp0_0.n();
      } else {
        tmp_9 = false;
      }
      if (tmp_9) {
        tmp$ret$18 = true;
        break $l$block_1;
      }
      var _iterator__ex2g4s_4 = tmp0_0.g();
      while (_iterator__ex2g4s_4.h()) {
        var element_3 = _iterator__ex2g4s_4.i();
        if (element_3.yo_1 === element_2.lo_1) {
          tmp$ret$18 = false;
          break $l$block_1;
        }
      }
      tmp$ret$18 = true;
    }
    if (tmp$ret$18) {
      destination_2.e(element_2);
    }
  }
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s_5 = destination_2.g();
  while (_iterator__ex2g4s_5.h()) {
    var element_4 = _iterator__ex2g4s_5.i();
    var tmp_10 = sum;
    sum = tmp_10 + element_4.po_1 | 0;
  }
  out.windowCount = sum;
  out.barCount = result.dl();
  out.glassArea = cutList.cp();
  // Inline function 'kotlin.collections.map' call
  var this_1 = cutList.xo_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_6 = this_1.g();
  while (_iterator__ex2g4s_6.h()) {
    var item_0 = _iterator__ex2g4s_6.i();
    var tmp$ret$24 = item_0.i1_1;
    destination_3.e(tmp$ret$24);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.cautions = copyToArray(destination_3);
  // Inline function 'kotlin.collections.map' call
  var this_2 = cutList.wo_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_7 = this_2.g();
  while (_iterator__ex2g4s_7.h()) {
    var item_1 = _iterator__ex2g4s_7.i();
    var q = obj();
    q.label = item_1.zo_1;
    var tmp0_elvis_lhs_0 = rowOf.e1(item_1.yo_1);
    q.row = tmp0_elvis_lhs_0 == null ? -1 : tmp0_elvis_lhs_0;
    q.kind = item_1.ap_1.i1_1;
    q.detail = item_1.bp_1;
    destination_4.e(q);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.problems = copyToArray(destination_4);
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0_1 = system.on_1;
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination_5 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_8 = tmp0_1.g();
  while (_iterator__ex2g4s_8.h()) {
    var element_5 = _iterator__ex2g4s_8.i();
    var tmp$ret$34;
    $l$block_2: {
      // Inline function 'kotlin.collections.filter' call
      var tmp0_2 = cutList.to_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination_6 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_9 = tmp0_2.g();
      while (_iterator__ex2g4s_9.h()) {
        var element_6 = _iterator__ex2g4s_9.i();
        if (element_6.gp_1 === element_5.wn_1) {
          destination_6.e(element_6);
        }
      }
      var lines = destination_6;
      if (lines.n()) {
        tmp$ret$34 = null;
        break $l$block_2;
      }
      var q_0 = obj();
      q_0.key = element_5.wn_1;
      q_0.name = element_5.xn_1;
      q_0.barLength = element_5.yn_1;
      // Inline function 'kotlin.collections.groupBy' call
      // Inline function 'kotlin.collections.groupByTo' call
      var destination_7 = LinkedHashMap_init_$Create$();
      var _iterator__ex2g4s_10 = lines.g();
      while (_iterator__ex2g4s_10.h()) {
        var element_7 = _iterator__ex2g4s_10.i();
        var key = new Triple(element_7.fp_1, element_7.hp_1, element_7.jp_1);
        // Inline function 'kotlin.collections.getOrPut' call
        var value = destination_7.e1(key);
        var tmp_11;
        if (value == null) {
          var answer = ArrayList_init_$Create$();
          destination_7.b3(key, answer);
          tmp_11 = answer;
        } else {
          tmp_11 = value;
        }
        var list_0 = tmp_11;
        list_0.e(element_7);
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_8 = ArrayList_init_$Create$_0(destination_7.j());
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_11 = destination_7.h1().g();
      while (_iterator__ex2g4s_11.h()) {
        var item_2 = _iterator__ex2g4s_11.i();
        // Inline function 'kotlin.collections.component1' call
        var k = item_2.a1();
        // Inline function 'kotlin.collections.component2' call
        var ls = item_2.b1();
        var c = obj();
        c.piece = k.ze_1;
        c.length = k.af_1;
        c.cut = k.bf_1.i1_1;
        // Inline function 'kotlin.collections.sumOf' call
        var sum_0 = 0;
        var _iterator__ex2g4s_12 = ls.g();
        while (_iterator__ex2g4s_12.h()) {
          var element_8 = _iterator__ex2g4s_12.i();
          var tmp_12 = sum_0;
          sum_0 = tmp_12 + element_8.ip_1 | 0;
        }
        c.quantity = sum_0;
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_9 = ArrayList_init_$Create$_0(collectionSizeOrDefault(ls, 10));
        var _iterator__ex2g4s_13 = ls.g();
        while (_iterator__ex2g4s_13.h()) {
          var item_3 = _iterator__ex2g4s_13.i();
          var tmp$ret$53 = item_3.ep_1;
          destination_9.e(tmp$ret$53);
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        var this_3 = distinct(destination_9);
        c.openings = copyToArray(this_3);
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_10 = ArrayList_init_$Create$_0(collectionSizeOrDefault(ls, 10));
        var _iterator__ex2g4s_14 = ls.g();
        while (_iterator__ex2g4s_14.h()) {
          var item_4 = _iterator__ex2g4s_14.i();
          var tmp0_elvis_lhs_1 = rowOf.e1(item_4.dp_1);
          var tmp$ret$57 = tmp0_elvis_lhs_1 == null ? 0 : tmp0_elvis_lhs_1;
          destination_10.e(tmp$ret$57);
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        var this_4 = distinct(destination_10);
        c.rows = copyToArray(this_4);
        destination_8.e(c);
      }
      // Inline function 'kotlin.collections.sortedByDescending' call
      // Inline function 'kotlin.comparisons.compareByDescending' call
      var tmp_13 = planFrame$lambda;
      var tmp$ret$60 = new sam$kotlin_Comparator$0_0(tmp_13);
      // Inline function 'kotlin.collections.toTypedArray' call
      var this_5 = sortedWith(destination_8, tmp$ret$60);
      q_0.cuts = copyToArray(this_5);
      // Inline function 'kotlin.collections.filter' call
      var tmp0_3 = result.bl_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination_11 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_15 = tmp0_3.g();
      while (_iterator__ex2g4s_15.h()) {
        var element_9 = _iterator__ex2g4s_15.i();
        if (element_9.ml_1.gl_1 === element_5.wn_1) {
          destination_11.e(element_9);
        }
      }
      var bars = destination_11;
      q_0.count = bars.j();
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_12 = ArrayList_init_$Create$_0(collectionSizeOrDefault(bars, 10));
      var _iterator__ex2g4s_16 = bars.g();
      while (_iterator__ex2g4s_16.h()) {
        var item_5 = _iterator__ex2g4s_16.i();
        var o = obj();
        o.length = item_5.ml_1.hl_1;
        o.utilization = item_5.yi();
        o.leftover = item_5.pl_1;
        o.reusableOffcut = item_5.ql_1;
        // Inline function 'kotlin.collections.map' call
        var this_6 = item_5.nl_1;
        // Inline function 'kotlin.collections.mapTo' call
        var destination_13 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
        var _iterator__ex2g4s_17 = this_6.g();
        while (_iterator__ex2g4s_17.h()) {
          var item_6 = _iterator__ex2g4s_17.i();
          var line = cutList.to_1.o(toInt(removePrefix(item_6.rl_1, 'p')));
          var x = obj();
          var tmp0_elvis_lhs_2 = rowOf.e1(line.dp_1);
          x.row = tmp0_elvis_lhs_2 == null ? 0 : tmp0_elvis_lhs_2;
          x.piece = line.fp_1;
          x.opening = line.ep_1;
          x.start = item_6.tl_1;
          x.length = item_6.ul_1;
          destination_13.e(x);
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        o.pieces = copyToArray(destination_13);
        destination_12.e(o);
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
      destination_5.e(tmp0_safe_receiver_0);
    }
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.profiles = copyToArray(destination_5);
  // Inline function 'kotlin.collections.map' call
  var this_7 = cutList.uo_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_14 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
  var _iterator__ex2g4s_18 = this_7.g();
  while (_iterator__ex2g4s_18.h()) {
    var item_7 = _iterator__ex2g4s_18.i();
    var q_1 = obj();
    q_1.opening = item_7.mp_1;
    var tmp0_elvis_lhs_3 = rowOf.e1(item_7.lp_1);
    q_1.row = tmp0_elvis_lhs_3 == null ? 0 : tmp0_elvis_lhs_3;
    q_1.name = item_7.np_1;
    q_1.width = item_7.op_1;
    q_1.height = item_7.pp_1;
    q_1.quantity = item_7.qp_1;
    destination_14.e(q_1);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.glass = copyToArray(destination_14);
  // Inline function 'kotlin.collections.map' call
  var this_8 = cutList.vo_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_15 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
  var _iterator__ex2g4s_19 = this_8.g();
  while (_iterator__ex2g4s_19.h()) {
    var item_8 = _iterator__ex2g4s_19.i();
    var q_2 = obj();
    q_2.name = item_8.rp_1;
    q_2.unit = item_8.sp_1.i1_1;
    q_2.amount = item_8.tp_1;
    destination_15.e(q_2);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.accessories = copyToArray(destination_15);
  // Inline function 'kotlin.collections.map' call
  var this_9 = result.cl_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_16 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_9, 10));
  var _iterator__ex2g4s_20 = this_9.g();
  while (_iterator__ex2g4s_20.h()) {
    var item_9 = _iterator__ex2g4s_20.i();
    var q_3 = obj();
    q_3.label = item_9.qk_1;
    q_3.count = item_9.rk_1;
    destination_16.e(q_3);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.unplaced = copyToArray(destination_16);
  return out;
}
function planRecipe(input) {
  _init_properties_WebApi_kt__6t4sxm();
  var tmp = Companion_getInstance_16();
  var tmp_0 = input.recipe;
  var recipe = tmp.xp((!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : THROW_CCE());
  var design = recipe.yp_1;
  var tmp0 = get_entries_2();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = element.i1_1.toLowerCase();
      if (equals(tmp$ret$2, input.board)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var board = tmp0_elvis_lhs == null ? PlanBoard_BIRCH_getInstance() : tmp0_elvis_lhs;
  var tmp1_elvis_lhs = input.values;
  var given = tmp1_elvis_lhs == null ? obj() : tmp1_elvis_lhs;
  // Inline function 'kotlin.collections.associate' call
  var this_0 = design.hq_1;
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = this_0.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element_0.jq_1, num(given[element_0.jq_1], element_0.kq_1));
    destination.b3(pair.ta_1, pair.ua_1);
  }
  var values = new PlanValues(destination, board);
  var m = design.nq(values);
  var out = obj();
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  out.stock = design.gq_1.i1_1.toLowerCase();
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  out.kind = design.eq_1.i1_1.toLowerCase();
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  out.style = design.fq_1.i1_1.toLowerCase();
  // Inline function 'kotlin.collections.map' call
  var this_1 = design.hq_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_1 = this_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var item = _iterator__ex2g4s_1.i();
    var o = obj();
    o.key = item.jq_1;
    o.value = item.kq_1;
    o.min = item.lq_1;
    o.max = item.mq_1;
    destination_0.e(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.inputs = copyToArray(destination_0);
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_2 = recipe.cq_1;
  out.partKeys = copyToArray(this_2);
  out.spans = recipe.bq_1;
  out.possible = m.dr();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  out.size = [m.oq_1, m.pq_1, m.qq_1];
  out.tall = m.br_1;
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_3 = m.tq_1;
  out.cells = copyToArray(this_3);
  out.clear = m.uq_1;
  out.limit = m.vq_1;
  out.cols = m.wq_1;
  out.raised = m.xq_1;
  var vars = obj();
  // Inline function 'kotlin.collections.forEach' call
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_2 = m.yq_1.h1().g();
  while (_iterator__ex2g4s_2.h()) {
    var element_1 = _iterator__ex2g4s_2.i();
    // Inline function 'kotlin.collections.component1' call
    var k = element_1.a1();
    // Inline function 'kotlin.collections.component2' call
    var x = element_1.b1();
    vars[k] = x;
  }
  out.vars = vars;
  // Inline function 'kotlin.collections.map' call
  var this_4 = m.sq_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
  var _iterator__ex2g4s_3 = this_4.g();
  while (_iterator__ex2g4s_3.h()) {
    var item_0 = _iterator__ex2g4s_3.i();
    var o_0 = obj();
    o_0.key = item_0.er_1;
    o_0.l = item_0.fr_1;
    o_0.w = item_0.gr_1;
    o_0.t = item_0.hr_1;
    o_0.q = item_0.ir_1;
    o_0.ready = m.cr_1.y(item_0.er_1);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    o_0.shape = item_0.jr_1.i1_1.toLowerCase();
    destination_1.e(o_0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.parts = copyToArray(destination_1);
  var tmp2_safe_receiver = m.ar_1;
  var tmp_1;
  if (tmp2_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.let' call
    var o_1 = obj();
    o_1.width = tmp2_safe_receiver.kr_1;
    o_1.length = tmp2_safe_receiver.lr_1;
    // Inline function 'kotlin.collections.map' call
    var this_5 = tmp2_safe_receiver.mr_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
    var _iterator__ex2g4s_4 = this_5.g();
    while (_iterator__ex2g4s_4.h()) {
      var item_1 = _iterator__ex2g4s_4.i();
      var q = obj();
      q.key = item_1.nr_1;
      q.x = item_1.or_1;
      q.y = item_1.pr_1;
      q.l = item_1.qr_1;
      q.w = item_1.rr_1;
      destination_2.e(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o_1.pieces = copyToArray(destination_2);
    tmp_1 = o_1;
  }
  out.roll = tmp_1;
  // Inline function 'kotlin.collections.map' call
  var this_6 = m.dr() ? drawOrder(m.rq_1) : emptyList();
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
  var _iterator__ex2g4s_5 = this_6.g();
  while (_iterator__ex2g4s_5.h()) {
    var item_2 = _iterator__ex2g4s_5.i();
    var o_2 = obj();
    o_2.part = item_2.sr_1;
    o_2.free = item_2.zr_1;
    var shown = item_2.zr_1 && get_openings().y(item_2.sr_1) && !(item_2.as_1 == null) ? take(item_2.cs(), 2) : item_2.cs();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_4 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_6 = shown.g();
    while (_iterator__ex2g4s_6.h()) {
      var element_2 = _iterator__ex2g4s_6.i();
      if (element_2.es_1.ks(PlanMath_getInstance().gs_1) > 1.0E-6) {
        destination_4.e(element_2);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_4, 10));
    var _iterator__ex2g4s_7 = destination_4.g();
    while (_iterator__ex2g4s_7.h()) {
      var item_3 = _iterator__ex2g4s_7.i();
      var q_0 = obj();
      q_0.shade = coerceIn(item_3.es_1.js_1 - item_3.es_1.hs_1, -1.0, 1.0);
      // Inline function 'kotlin.collections.map' call
      var this_7 = item_3.ds_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
      var _iterator__ex2g4s_8 = this_7.g();
      while (_iterator__ex2g4s_8.h()) {
        var item_4 = _iterator__ex2g4s_8.i();
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$51 = [item_4.hs_1, item_4.is_1, item_4.js_1];
        destination_6.e(tmp$ret$51);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      q_0.at = copyToArray(destination_6);
      destination_5.e(q_0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o_2.faces = copyToArray(destination_5);
    destination_3.e(o_2);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.boxes = copyToArray(destination_3);
  return out;
}
function obj() {
  _init_properties_WebApi_kt__6t4sxm();
  return {};
}
function num(value, fallback) {
  fallback = fallback === VOID ? 0.0 : fallback;
  _init_properties_WebApi_kt__6t4sxm();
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
  _init_properties_WebApi_kt__6t4sxm();
  var tmp;
  if (value == null || value == undefined) {
    tmp = emptyList();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = toList(value);
  }
  return tmp;
}
function drawOrder(boxes) {
  _init_properties_WebApi_kt__6t4sxm();
  // Inline function 'kotlin.collections.partition' call
  var first = ArrayList_init_$Create$();
  var second = ArrayList_init_$Create$();
  var _iterator__ex2g4s = boxes.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.zr_1 && get_openings().y(element.sr_1)) {
      first.e(element);
    } else {
      second.e(element);
    }
  }
  var _destruct__k2r9zo = new Pair(first, second);
  var holes = _destruct__k2r9zo.va();
  var solid = _destruct__k2r9zo.wa();
  var out = toMutableList(PlanMath_getInstance().ls(solid));
  var _iterator__ex2g4s_0 = holes.g();
  while (_iterator__ex2g4s_0.h()) {
    var h = _iterator__ex2g4s_0.i();
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfLast' call
      var iterator = out.p(out.j());
      while (iterator.o2()) {
        var it = iterator.q2();
        if (!it.zr_1 && drawOrder$meet(it.tr_1, it.wr_1, h.tr_1, h.wr_1) && drawOrder$meet(it.ur_1, it.xr_1, h.ur_1, h.xr_1) && drawOrder$meet(it.vr_1, it.yr_1, h.vr_1, h.yr_1)) {
          tmp$ret$2 = iterator.p2();
          break $l$block;
        }
      }
      tmp$ret$2 = -1;
    }
    var at = tmp$ret$2;
    out.r2(at < 0 ? out.j() : at + 1 | 0, h);
  }
  return out;
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.ms_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).h9 = function (a, b) {
  return this.ms_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).s1 = function () {
  return this.ms_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function planTiles$rect(r) {
  var o = obj();
  o.x = r.ns_1;
  o.y = r.os_1;
  o.w = r.ps_1;
  o.h = r.qs_1;
  return o;
}
function planFrame$lambda(a, b) {
  _init_properties_WebApi_kt__6t4sxm();
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.length;
  var tmp_0 = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  var tmp_1 = a.length;
  var tmp$ret$2 = (!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE();
  return compareValues(tmp_0, tmp$ret$2);
}
function drawOrder$meet(a, da, b, db) {
  return a < b + db - 0.01 && b < a + da - 0.01;
}
var properties_initialized_WebApi_kt_8p2s9k;
function _init_properties_WebApi_kt__6t4sxm() {
  if (!properties_initialized_WebApi_kt_8p2s9k) {
    properties_initialized_WebApi_kt_8p2s9k = true;
    openings = setOf_0(['hole', 'gap']);
  }
}
function node($this, x, y, w, h) {
  // Inline function 'kotlin.also' call
  var this_0 = new FreeRect(x, y, w, h, $this.bt_1.j());
  // Inline function 'kotlin.collections.plusAssign' call
  $this.bt_1.e(this_0);
  return this_0;
}
function splitFree($this, r, w, h, rule) {
  var lw = r.ft_1 - w;
  var lh = r.gt_1 - h;
  var tmp0_subject = $this.ss_1.ot_1;
  var tmp;
  switch (tmp0_subject == null ? -1 : tmp0_subject.j1_1) {
    case 0:
      // Inline function 'kotlin.takeIf' call

      var tmp_0;
      if (r.dt_1 <= 1.0E-6 && r.ft_1 >= $this.ws_1 - 1.0E-6) {
        tmp_0 = true;
      } else {
        tmp_0 = null;
      }

      tmp = tmp_0;
      break;
    case 1:
      // Inline function 'kotlin.takeIf' call

      var tmp_1;
      if (r.et_1 <= 1.0E-6 && r.gt_1 >= $this.xs_1 - 1.0E-6) {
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
    switch (rule.j1_1) {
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
        tmp_3 = r.ft_1 <= r.gt_1;
        break;
      case 5:
        tmp_3 = r.ft_1 > r.gt_1;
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
      var near = node($this, r.dt_1, r.et_1, r.ft_1, h);
      var rest = node($this, r.dt_1, r.et_1 + h, r.ft_1, lh);
      addCut($this, CutDirection_ALONG_LENGTH_getInstance(), r.et_1 + h, r.dt_1, r.dt_1 + r.ft_1, piece, near, rest);
      piece = near;
    }
    if (lw > 1.0E-6) {
      var near_0 = node($this, r.dt_1, r.et_1, w, h);
      var rest_0 = node($this, r.dt_1 + w, r.et_1, lw, h);
      addCut($this, CutDirection_ALONG_WIDTH_getInstance(), r.dt_1 + w, r.et_1, r.et_1 + h, piece, near_0, rest_0);
    }
  } else {
    if (lw > 1.0E-6) {
      var near_1 = node($this, r.dt_1, r.et_1, w, r.gt_1);
      var rest_1 = node($this, r.dt_1 + w, r.et_1, lw, r.gt_1);
      addCut($this, CutDirection_ALONG_WIDTH_getInstance(), r.dt_1 + w, r.et_1, r.et_1 + r.gt_1, piece, near_1, rest_1);
      piece = near_1;
    }
    if (lh > 1.0E-6) {
      var near_2 = node($this, r.dt_1, r.et_1, w, h);
      var rest_2 = node($this, r.dt_1, r.et_1 + h, w, lh);
      addCut($this, CutDirection_ALONG_LENGTH_getInstance(), r.et_1 + h, r.dt_1, r.dt_1 + w, piece, near_2, rest_2);
    }
  }
}
function addCut($this, direction, boundary, from, to, piece, near, rest) {
  var tmp0 = $this.at_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new RawCut(direction, boundary, from, to, piece.ht_1, near.ht_1, rest.ht_1);
  tmp0.e(element);
  if (rest.ft_1 > $this.ts_1 + 1.0E-6 && rest.gt_1 > $this.ts_1 + 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    $this.ys_1.e(rest);
  }
}
function sequence($this) {
  // Inline function 'kotlin.collections.associateBy' call
  var this_0 = $this.at_1;
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp$ret$2 = element.ut_1;
    destination.b3(tmp$ret$2, element);
  }
  var byNode = destination;
  var out = ArrayList_init_$Create$_0($this.at_1.j());
  sequence$visit(byNode, $this, out, 0, 1);
  return out;
}
function Companion_12() {
  Companion_instance_12 = this;
  var tmp = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp.xt_1 = booleanArrayOf([false, true]);
  var tmp_0 = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp_0.yt_1 = booleanArrayOf([false]);
}
var Companion_instance_12;
function Companion_getInstance_12() {
  if (Companion_instance_12 == null)
    new Companion_12();
  return Companion_instance_12;
}
function sam$kotlin_Comparator$0_1(function_0) {
  this.zt_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).h9 = function (a, b) {
  return this.zt_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).s1 = function () {
  return this.zt_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sam$kotlin_Comparator$0_2(function_0) {
  this.au_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_2).h9 = function (a, b) {
  return this.au_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).s1 = function () {
  return this.au_1;
};
protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function GuillotineSheet$toLayout$lambda(this$0) {
  return function (it) {
    return new Offcut(this$0.us_1 + it.dt_1, this$0.vs_1 + it.et_1, it.ft_1 - this$0.ts_1, it.gt_1 - this$0.ts_1);
  };
}
function GuillotineSheet$toLayout$lambda_0(this$0) {
  return function (o) {
    var tmp0 = o.ej_1;
    // Inline function 'kotlin.math.max' call
    var b = o.fj_1;
    var long = Math.max(tmp0, b);
    var tmp0_0 = o.ej_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = o.fj_1;
    var short = Math.min(tmp0_0, b_0);
    return long + 1.0E-6 >= this$0.ss_1.kt_1 && short + 1.0E-6 >= this$0.ss_1.lt_1;
  };
}
function GuillotineSheet$toLayout$lambda_1(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.gj();
  var tmp$ret$2 = a.gj();
  return compareValues(tmp, tmp$ret$2);
}
function sequence$visit$collect(byNode, direction, group, strips, n) {
  var c = byNode.e1(n);
  if (!(c == null) && c.qt_1.equals(direction)) {
    // Inline function 'kotlin.collections.plusAssign' call
    group.e(c);
    sequence$visit$collect(byNode, direction, group, strips, c.vt_1);
    sequence$visit$collect(byNode, direction, group, strips, c.wt_1);
  } else {
    // Inline function 'kotlin.collections.plusAssign' call
    strips.e(n);
  }
}
function GuillotineSheet$sequence$visit$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.rt_1;
  var tmp$ret$2 = b.rt_1;
  return compareValues(tmp, tmp$ret$2);
}
function GuillotineSheet$sequence$visit$lambda_0($alongY, this$0) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = $alongY ? this$0.bt_1.o(a).et_1 : this$0.bt_1.o(a).dt_1;
    var tmp$ret$2 = $alongY ? this$0.bt_1.o(b).et_1 : this$0.bt_1.o(b).dt_1;
    return compareValues(tmp, tmp$ret$2);
  };
}
function sequence$visit(byNode, this$0, out, node, stage) {
  var tmp0_safe_receiver = byNode.e1(node);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qt_1;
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
  if (group.j() > 1) {
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_0 = GuillotineSheet$sequence$visit$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0_2(tmp_0);
    sortWith_0(group, tmp$ret$1);
  }
  var rect = this$0.bt_1.o(node);
  var alongY = direction.equals(CutDirection_ALONG_LENGTH_getInstance());
  var axisOrigin = alongY ? this$0.vs_1 : this$0.us_1;
  var otherOrigin = alongY ? this$0.us_1 : this$0.vs_1;
  var start = alongY ? rect.et_1 : rect.dt_1;
  var end = start + (alongY ? rect.gt_1 : rect.ft_1);
  var _iterator__ex2g4s = group.g();
  while (_iterator__ex2g4s.h()) {
    var c = _iterator__ex2g4s.i();
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Cut(out.j() + 1 | 0, direction, axisOrigin + c.rt_1 - this$0.ts_1 / 2, otherOrigin + c.st_1, otherOrigin + c.tt_1 - this$0.ts_1, stage, axisOrigin + start, axisOrigin + end - this$0.ts_1, c.rt_1 - this$0.ts_1 - start);
    out.e(element);
    start = c.rt_1;
  }
  // Inline function 'kotlin.collections.sortBy' call
  if (strips.j() > 1) {
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_1 = GuillotineSheet$sequence$visit$lambda_0(alongY, this$0);
    var tmp$ret$4 = new sam$kotlin_Comparator$0_2(tmp_1);
    sortWith_0(strips, tmp$ret$4);
  }
  var _iterator__ex2g4s_0 = strips.g();
  while (_iterator__ex2g4s_0.h()) {
    var strip = _iterator__ex2g4s_0.i();
    sequence$visit(byNode, this$0, out, strip, stage + 1 | 0);
  }
}
function GuillotineSheet(stock, settings) {
  Companion_getInstance_12();
  this.rs_1 = stock;
  this.ss_1 = settings;
  this.ts_1 = this.ss_1.it_1;
  this.us_1 = this.ss_1.jt_1.bu_1;
  this.vs_1 = this.ss_1.jt_1.du_1;
  this.ws_1 = this.rs_1.nj_1 - this.ss_1.jt_1.bu_1 - this.ss_1.jt_1.cu_1 + this.ts_1;
  this.xs_1 = this.rs_1.oj_1 - this.ss_1.jt_1.du_1 - this.ss_1.jt_1.eu_1 + this.ts_1;
  this.ys_1 = ArrayList_init_$Create$();
  this.zs_1 = ArrayList_init_$Create$();
  this.at_1 = ArrayList_init_$Create$();
  this.bt_1 = ArrayList_init_$Create$();
  this.ct_1 = 0.0;
  var root = node(this, 0.0, 0.0, this.ws_1, this.xs_1);
  if (this.ws_1 > this.ts_1 + 1.0E-6 && this.xs_1 > this.ts_1 + 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.ys_1.e(root);
  }
}
protoOf(GuillotineSheet).fu = function () {
  return this.zs_1.j();
};
protoOf(GuillotineSheet).gu = function (part) {
  return !(part.mi_1.equals(Grain_ALONG_LENGTH_getInstance()) && this.rs_1.rj_1.equals(Grain_ALONG_LENGTH_getInstance()));
};
protoOf(GuillotineSheet).hu = function (part) {
  var tmp0_elvis_lhs = firstOrNull(this.ys_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var r = tmp;
  var w = part.ii_1 + this.ts_1;
  var h = part.ji_1 + this.ts_1;
  if (w <= r.ft_1 + 1.0E-6 && h <= r.gt_1 + 1.0E-6)
    return true;
  return this.gu(part) && h <= r.ft_1 + 1.0E-6 && w <= r.gt_1 + 1.0E-6;
};
protoOf(GuillotineSheet).iu = function (part, choice, split) {
  var pw = part.ii_1 + this.ts_1;
  var ph = part.ji_1 + this.ts_1;
  var tmp;
  if (this.gu(part)) {
    // Inline function 'kotlin.math.abs' call
    var x = part.ii_1 - part.ji_1;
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
  var last = this.ys_1.j() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var r = this.ys_1.o(i);
      var indexedObject = rotatable ? Companion_getInstance_12().xt_1 : Companion_getInstance_12().yt_1;
      var inductionVariable_0 = 0;
      var last_0 = indexedObject.length;
      $l$loop: while (inductionVariable_0 < last_0) {
        var rotated = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var w = rotated ? ph : pw;
        var h = rotated ? pw : ph;
        if (w > r.ft_1 + 1.0E-6 || h > r.gt_1 + 1.0E-6)
          continue $l$loop;
        var lw = r.ft_1 - w;
        var lh = r.gt_1 - h;
        var s1;
        var s2;
        switch (choice.j1_1) {
          case 0:
            s1 = r.ft_1 * r.gt_1 - w * h;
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
            s1 = r.et_1;
            s2 = r.dt_1;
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
  var r_0 = this.ys_1.i2(bestIndex);
  var w_0 = bestRotated ? ph : pw;
  var h_0 = bestRotated ? pw : ph;
  var x_0 = this.us_1 + r_0.dt_1;
  var y = this.vs_1 + r_0.et_1;
  var tmp0 = this.zs_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Placement(part.hi_1, part.li_1, x_0, y, bestRotated ? part.ji_1 : part.ii_1, bestRotated ? part.ii_1 : part.ji_1, bestRotated, part.pi_1, part.qi_1, Shapes_instance.ju(part.ri_1, x_0, y, part.ji_1, bestRotated), part.si_1, part.ti_1);
  tmp0.e(element);
  this.ct_1 = this.ct_1 + part.ii_1 * part.ji_1;
  splitFree(this, r_0, w_0, h_0, split);
  return true;
};
protoOf(GuillotineSheet).ku = function () {
  var tmp = asSequence(this.ys_1);
  var tmp_0 = map(tmp, GuillotineSheet$toLayout$lambda(this));
  // Inline function 'kotlin.sequences.sortedByDescending' call
  var this_0 = filter(tmp_0, GuillotineSheet$toLayout$lambda_0(this));
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = GuillotineSheet$toLayout$lambda_1;
  var tmp$ret$1 = new sam$kotlin_Comparator$0_1(tmp_1);
  var tmp$ret$0 = sortedWith_0(this_0, tmp$ret$1);
  var offcuts = toList_1(tmp$ret$0);
  return new SheetLayout(this.rs_1, toList_0(this.zs_1), sequence(this), offcuts);
};
function FreeRect(x, y, w, h, node) {
  this.dt_1 = x;
  this.et_1 = y;
  this.ft_1 = w;
  this.gt_1 = h;
  this.ht_1 = node;
}
protoOf(FreeRect).toString = function () {
  return 'FreeRect(x=' + this.dt_1 + ', y=' + this.et_1 + ', w=' + this.ft_1 + ', h=' + this.gt_1 + ', node=' + this.ht_1 + ')';
};
protoOf(FreeRect).hashCode = function () {
  var result = getNumberHashCode(this.dt_1);
  result = imul_0(result, 31) + getNumberHashCode(this.et_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ft_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.gt_1) | 0;
  result = imul_0(result, 31) + this.ht_1 | 0;
  return result;
};
protoOf(FreeRect).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof FreeRect))
    return false;
  if (!equals(this.dt_1, other.dt_1))
    return false;
  if (!equals(this.et_1, other.et_1))
    return false;
  if (!equals(this.ft_1, other.ft_1))
    return false;
  if (!equals(this.gt_1, other.gt_1))
    return false;
  if (!(this.ht_1 === other.ht_1))
    return false;
  return true;
};
function RawCut(direction, boundary, from, to, node, near, rest) {
  this.qt_1 = direction;
  this.rt_1 = boundary;
  this.st_1 = from;
  this.tt_1 = to;
  this.ut_1 = node;
  this.vt_1 = near;
  this.wt_1 = rest;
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
  this.gl_1 = id;
  this.hl_1 = length;
  this.il_1 = quantity;
  this.jl_1 = costPerBar;
  this.kl_1 = isOffcut;
  this.ll_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.hl_1 > 0)) {
    var message = 'Boy pozitif olmal\u0131: ' + this.gl_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.il_1 == null || this.il_1 >= 0)) {
    var message_0 = 'Adet negatif olamaz: ' + this.gl_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(BarStock).lu = function (id, length, quantity, costPerBar, isOffcut, material) {
  return new BarStock(id, length, quantity, costPerBar, isOffcut, material);
};
protoOf(BarStock).mu = function (id, length, quantity, costPerBar, isOffcut, material, $super) {
  id = id === VOID ? this.gl_1 : id;
  length = length === VOID ? this.hl_1 : length;
  quantity = quantity === VOID ? this.il_1 : quantity;
  costPerBar = costPerBar === VOID ? this.jl_1 : costPerBar;
  isOffcut = isOffcut === VOID ? this.kl_1 : isOffcut;
  material = material === VOID ? this.ll_1 : material;
  return $super === VOID ? this.lu(id, length, quantity, costPerBar, isOffcut, material) : $super.lu.call(this, id, length, quantity, costPerBar, isOffcut, material);
};
protoOf(BarStock).toString = function () {
  return 'BarStock(id=' + this.gl_1 + ', length=' + this.hl_1 + ', quantity=' + this.il_1 + ', costPerBar=' + this.jl_1 + ', isOffcut=' + this.kl_1 + ', material=' + this.ll_1 + ')';
};
protoOf(BarStock).hashCode = function () {
  var result = getStringHashCode(this.gl_1);
  result = imul_0(result, 31) + getNumberHashCode(this.hl_1) | 0;
  result = imul_0(result, 31) + (this.il_1 == null ? 0 : this.il_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.jl_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.kl_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ll_1) | 0;
  return result;
};
protoOf(BarStock).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarStock))
    return false;
  if (!(this.gl_1 === other.gl_1))
    return false;
  if (!equals(this.hl_1, other.hl_1))
    return false;
  if (!(this.il_1 == other.il_1))
    return false;
  if (!equals(this.jl_1, other.jl_1))
    return false;
  if (!(this.kl_1 === other.kl_1))
    return false;
  if (!(this.ll_1 === other.ll_1))
    return false;
  return true;
};
function LinearPart(id, length, quantity, label, material) {
  quantity = quantity === VOID ? 1 : quantity;
  label = label === VOID ? id : label;
  material = material === VOID ? null : material;
  this.wk_1 = id;
  this.xk_1 = length;
  this.yk_1 = quantity;
  this.zk_1 = label;
  this.al_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.xk_1 > 0)) {
    var message = 'Par\xE7a boyu pozitif olmal\u0131: ' + this.wk_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.yk_1 >= 0)) {
    var message_0 = 'Par\xE7a adedi negatif olamaz: ' + this.wk_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(LinearPart).toString = function () {
  return 'LinearPart(id=' + this.wk_1 + ', length=' + this.xk_1 + ', quantity=' + this.yk_1 + ', label=' + this.zk_1 + ', material=' + this.al_1 + ')';
};
protoOf(LinearPart).hashCode = function () {
  var result = getStringHashCode(this.wk_1);
  result = imul_0(result, 31) + getNumberHashCode(this.xk_1) | 0;
  result = imul_0(result, 31) + this.yk_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.zk_1) | 0;
  result = imul_0(result, 31) + (this.al_1 == null ? 0 : getStringHashCode(this.al_1)) | 0;
  return result;
};
protoOf(LinearPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearPart))
    return false;
  if (!(this.wk_1 === other.wk_1))
    return false;
  if (!equals(this.xk_1, other.xk_1))
    return false;
  if (!(this.yk_1 === other.yk_1))
    return false;
  if (!(this.zk_1 === other.zk_1))
    return false;
  if (!(this.al_1 == other.al_1))
    return false;
  return true;
};
function LinearSettings(kerf, trimStart, trimEnd, minOffcutLength) {
  kerf = kerf === VOID ? 3.0 : kerf;
  trimStart = trimStart === VOID ? 0.0 : trimStart;
  trimEnd = trimEnd === VOID ? 0.0 : trimEnd;
  minOffcutLength = minOffcutLength === VOID ? 300.0 : minOffcutLength;
  this.nu_1 = kerf;
  this.ou_1 = trimStart;
  this.pu_1 = trimEnd;
  this.qu_1 = minOffcutLength;
  // Inline function 'kotlin.require' call
  if (!(this.nu_1 >= 0 && this.ou_1 >= 0 && this.pu_1 >= 0)) {
    var message = 'Paylar negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(LinearSettings).toString = function () {
  return 'LinearSettings(kerf=' + this.nu_1 + ', trimStart=' + this.ou_1 + ', trimEnd=' + this.pu_1 + ', minOffcutLength=' + this.qu_1 + ')';
};
protoOf(LinearSettings).hashCode = function () {
  var result = getNumberHashCode(this.nu_1);
  result = imul_0(result, 31) + getNumberHashCode(this.ou_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.pu_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.qu_1) | 0;
  return result;
};
protoOf(LinearSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearSettings))
    return false;
  if (!equals(this.nu_1, other.nu_1))
    return false;
  if (!equals(this.ou_1, other.ou_1))
    return false;
  if (!equals(this.pu_1, other.pu_1))
    return false;
  if (!equals(this.qu_1, other.qu_1))
    return false;
  return true;
};
function BarPiece(partId, label, start, length) {
  this.rl_1 = partId;
  this.sl_1 = label;
  this.tl_1 = start;
  this.ul_1 = length;
}
protoOf(BarPiece).toString = function () {
  return 'BarPiece(partId=' + this.rl_1 + ', label=' + this.sl_1 + ', start=' + this.tl_1 + ', length=' + this.ul_1 + ')';
};
protoOf(BarPiece).hashCode = function () {
  var result = getStringHashCode(this.rl_1);
  result = imul_0(result, 31) + getStringHashCode(this.sl_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.tl_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ul_1) | 0;
  return result;
};
protoOf(BarPiece).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarPiece))
    return false;
  if (!(this.rl_1 === other.rl_1))
    return false;
  if (!(this.sl_1 === other.sl_1))
    return false;
  if (!equals(this.tl_1, other.tl_1))
    return false;
  if (!equals(this.ul_1, other.ul_1))
    return false;
  return true;
};
function BarLayout(stock, pieces, cutPositions, leftover, reusableOffcut) {
  this.ml_1 = stock;
  this.nl_1 = pieces;
  this.ol_1 = cutPositions;
  this.pl_1 = leftover;
  this.ql_1 = reusableOffcut;
}
protoOf(BarLayout).fl = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.nl_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.ul_1;
  }
  return sum;
};
protoOf(BarLayout).yi = function () {
  return this.fl() / this.ml_1.hl_1;
};
protoOf(BarLayout).toString = function () {
  return 'BarLayout(stock=' + this.ml_1.toString() + ', pieces=' + toString_1(this.nl_1) + ', cutPositions=' + toString_1(this.ol_1) + ', leftover=' + this.pl_1 + ', reusableOffcut=' + this.ql_1 + ')';
};
protoOf(BarLayout).hashCode = function () {
  var result = this.ml_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.nl_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.ol_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.pl_1) | 0;
  result = imul_0(result, 31) + (this.ql_1 == null ? 0 : getNumberHashCode(this.ql_1)) | 0;
  return result;
};
protoOf(BarLayout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarLayout))
    return false;
  if (!this.ml_1.equals(other.ml_1))
    return false;
  if (!equals(this.nl_1, other.nl_1))
    return false;
  if (!equals(this.ol_1, other.ol_1))
    return false;
  if (!equals(this.pl_1, other.pl_1))
    return false;
  if (!equals(this.ql_1, other.ql_1))
    return false;
  return true;
};
function LinearResult(bars, unplaced) {
  this.bl_1 = bars;
  this.cl_1 = unplaced;
}
protoOf(LinearResult).dl = function () {
  return this.bl_1.j();
};
protoOf(LinearResult).el = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.bl_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.ml_1.hl_1;
  }
  return sum;
};
protoOf(LinearResult).fl = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.bl_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.fl();
  }
  return sum;
};
protoOf(LinearResult).yi = function () {
  return this.el() > 0 ? this.fl() / this.el() : 0.0;
};
protoOf(LinearResult).toString = function () {
  return 'LinearResult(bars=' + toString_1(this.bl_1) + ', unplaced=' + toString_1(this.cl_1) + ')';
};
protoOf(LinearResult).hashCode = function () {
  var result = hashCode_0(this.bl_1);
  result = imul_0(result, 31) + hashCode_0(this.cl_1) | 0;
  return result;
};
protoOf(LinearResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearResult))
    return false;
  if (!equals(this.bl_1, other.bl_1))
    return false;
  if (!equals(this.cl_1, other.cl_1))
    return false;
  return true;
};
function optimizeGroup($this, stocks, parts, settings) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = stocks.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.il_1 == null || element.il_1 > 0) {
      destination.e(element);
    }
  }
  var usable = destination;
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = usable.g();
    if (!iterator.h()) {
      tmp$ret$3 = null;
      break $l$block;
    }
    var it = iterator.i();
    var maxValue = capacity(LinearOptimizer_instance, it, settings);
    while (iterator.h()) {
      var it_0 = iterator.i();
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
  var _iterator__ex2g4s_0 = parts.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    if (element_0.yk_1 > 0 && element_0.xk_1 + settings.nu_1 > longest + 1.0E-6) {
      destination_0.e(element_0);
    }
  }
  var tooLong = destination_0;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = parts.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_1 = _iterator__ex2g4s_1.i();
    if (element_1.yk_1 > 0 && !tooLong.y(element_1)) {
      destination_1.e(element_1);
    }
  }
  var active = destination_1;
  var bestFill = runBestFill($this, usable, active, settings);
  var firstFit = runFirstFitDecreasing($this, usable, active, settings);
  var chosen = compare_0($this, bestFill, firstFit, usable) <= 0 ? bestFill : firstFit;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(tooLong, 10));
  var _iterator__ex2g4s_2 = tooLong.g();
  while (_iterator__ex2g4s_2.h()) {
    var item = _iterator__ex2g4s_2.i();
    var tmp$ret$15 = new UnplacedPart(item.wk_1, item.zk_1, item.yk_1, UnplacedReason_TOO_LARGE_getInstance());
    destination_2.e(tmp$ret$15);
  }
  var tmp = destination_2;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = chosen.su_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination_3 = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_3 = tmp0.h1().g();
  while (_iterator__ex2g4s_3.h()) {
    var element_2 = _iterator__ex2g4s_3.i();
    if (element_2.b1() > 0) {
      destination_3.b3(element_2.a1(), element_2.b1());
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(destination_3.j());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_4 = destination_3.h1().g();
  while (_iterator__ex2g4s_4.h()) {
    var item_0 = _iterator__ex2g4s_4.i();
    // Inline function 'kotlin.collections.component1' call
    var part = item_0.a1();
    // Inline function 'kotlin.collections.component2' call
    var count = item_0.b1();
    var tmp$ret$23 = new UnplacedPart(part.wk_1, part.zk_1, count, UnplacedReason_NO_STOCK_LEFT_getInstance());
    destination_4.e(tmp$ret$23);
  }
  var unplaced = plus(tmp, destination_4);
  // Inline function 'kotlin.collections.map' call
  var this_0 = chosen.ru_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s_5 = this_0.g();
  while (_iterator__ex2g4s_5.h()) {
    var item_1 = _iterator__ex2g4s_5.i();
    var tmp$ret$28 = layout(LinearOptimizer_instance, item_1.ta_1, item_1.ua_1, settings);
    destination_5.e(tmp$ret$28);
  }
  return new LinearResult(destination_5, unplaced);
}
function capacity($this, stock, s) {
  return stock.hl_1 - s.ou_1 - s.pu_1 + s.nu_1;
}
function Run(bars, remaining) {
  this.ru_1 = bars;
  this.su_1 = remaining;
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
  var _iterator__ex2g4s = parts.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    this_0.b3(element, element.yk_1);
  }
  var remaining = this_0;
  // Inline function 'kotlin.apply' call
  var this_1 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = stocks.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    this_1.b3(element_0.gl_1, element_0.il_1);
  }
  var counts = this_1;
  var bars = ArrayList_init_$Create$();
  $l$loop_2: while (true) {
    var tmp0 = remaining.g1();
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$8 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_1 = tmp0.g();
      while (_iterator__ex2g4s_1.h()) {
        var element_1 = _iterator__ex2g4s_1.i();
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
    var _iterator__ex2g4s_2 = stockOrder($this, stocks).g();
    $l$loop_1: while (_iterator__ex2g4s_2.h()) {
      var stock = _iterator__ex2g4s_2.i();
      var left = counts.e1(stock.gl_1);
      if (!(left == null) && left <= 0)
        continue $l$loop_1;
      var chosen = fillBar($this, capacity($this, stock, s), remaining, s.nu_1);
      if (chosen.n())
        continue $l$loop_1;
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var _iterator__ex2g4s_3 = chosen.g();
      while (_iterator__ex2g4s_3.h()) {
        var element_2 = _iterator__ex2g4s_3.i();
        var tmp_0 = sum;
        sum = tmp_0 + element_2.xk_1;
      }
      var used = sum;
      var current = best;
      var better = current == null ? true : !(current.ta_1.kl_1 === stock.kl_1) ? stock.kl_1 : used / stock.hl_1 > bestUsed / current.ta_1.hl_1 + 1.0E-6;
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
    bars.e(pick);
    var tmp1_safe_receiver = counts.e1(pick.ta_1.gl_1);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp2 = pick.ta_1.gl_1;
      // Inline function 'kotlin.collections.set' call
      var value = tmp1_safe_receiver - 1 | 0;
      counts.b3(tmp2, value);
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_4 = pick.ua_1.g();
    while (_iterator__ex2g4s_4.h()) {
      var element_3 = _iterator__ex2g4s_4.i();
      // Inline function 'kotlin.collections.set' call
      var value_0 = getValue(remaining, element_3) - 1 | 0;
      remaining.b3(element_3, value_0);
    }
  }
  return new Run(bars, remaining);
}
function fillBar($this, capacity, remaining, kerf) {
  // Inline function 'kotlin.comparisons.minOf' call
  var b = 2000000 / coerceAtLeast_0(capacity, 1.0E-6);
  var scale = Math.min(10.0, b);
  // Inline function 'kotlin.math.floor' call
  var x = capacity * scale + 1.0E-6;
  var tmp$ret$1 = Math.floor(x);
  var cap = numberToInt(tmp$ret$1);
  if (cap <= 0)
    return emptyList();
  var groups = ArrayList_init_$Create$();
  var weights = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = remaining.h1().g();
  $l$loop_0: while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    // Inline function 'kotlin.collections.component1' call
    var part = _destruct__k2r9zo.a1();
    // Inline function 'kotlin.collections.component2' call
    var count = _destruct__k2r9zo.b1();
    if (count <= 0)
      continue $l$loop_0;
    // Inline function 'kotlin.math.ceil' call
    var x_0 = (part.xk_1 + kerf) * scale - 1.0E-6;
    var tmp$ret$5 = Math.ceil(x_0);
    var w = coerceAtLeast(numberToInt(tmp$ret$5), 1);
    if (w > cap)
      continue $l$loop_0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = cap / w | 0;
    var left = Math.min(count, b_0);
    var chunk = 1;
    while (left > 0) {
      var tmp0 = chunk;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_1 = left;
      var take = Math.min(tmp0, b_1);
      // Inline function 'kotlin.collections.plusAssign' call
      var element = to(part, take);
      groups.e(element);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = imul_0(w, take);
      weights.e(element_0);
      left = left - take | 0;
      chunk = imul_0(chunk, 2);
    }
  }
  if (groups.n())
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
  var last = groups.j() - 1 | 0;
  if (inductionVariable <= last)
    $l$loop_1: do {
      var g = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var w_0 = weights.o(g);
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
    var _destruct__k2r9zo_0 = groups.o(via[c_0]);
    var part_0 = _destruct__k2r9zo_0.va();
    var take_0 = _destruct__k2r9zo_0.wa();
    // Inline function 'kotlin.repeat' call
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < take_0)
      do {
        var index = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        chosen.e(part_0);
      }
       while (inductionVariable_1 < take_0);
    c_0 = prev[c_0];
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_5 = LinearOptimizer$fillBar$lambda;
  var tmp$ret$16 = new sam$kotlin_Comparator$0_5(tmp_5);
  return sortedWith(chosen, tmp$ret$16);
}
function runFirstFitDecreasing($this, stocks, parts, s) {
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = parts.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = element.yk_1;
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.e(element);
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
  var _iterator__ex2g4s_0 = stocks.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    this_0.b3(element_0.gl_1, element_0.il_1);
  }
  var counts = this_0;
  var open = ArrayList_init_$Create$();
  var remaining = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_1 = instances.g();
  $l$loop_0: while (_iterator__ex2g4s_1.h()) {
    var part = _iterator__ex2g4s_1.i();
    var need = part.xk_1 + s.nu_1;
    var tmp$ret$14;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_2 = open.g();
      while (_iterator__ex2g4s_2.h()) {
        var element_1 = _iterator__ex2g4s_2.i();
        if (element_1.bf_1[0] + 1.0E-6 >= need) {
          tmp$ret$14 = element_1;
          break $l$block;
        }
      }
      tmp$ret$14 = null;
    }
    var bar = tmp$ret$14;
    if (!(bar == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      bar.af_1.e(part);
      var _array__4zh2yp = bar.bf_1;
      _array__4zh2yp[0] = _array__4zh2yp[0] - need;
      continue $l$loop_0;
    }
    var tmp0 = stockOrder($this, stocks);
    var tmp$ret$17;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_3 = tmp0.g();
      while (_iterator__ex2g4s_3.h()) {
        var element_2 = _iterator__ex2g4s_3.i();
        var left = counts.e1(element_2.gl_1);
        if ((left == null || left > 0) && capacity(LinearOptimizer_instance, element_2, s) + 1.0E-6 >= need) {
          tmp$ret$17 = element_2;
          break $l$block_0;
        }
      }
      tmp$ret$17 = null;
    }
    var stock = tmp$ret$17;
    if (stock == null) {
      var tmp0_elvis_lhs = remaining.e1(part);
      // Inline function 'kotlin.collections.set' call
      var value = (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) + 1 | 0;
      remaining.b3(part, value);
      continue $l$loop_0;
    }
    var tmp1_safe_receiver = counts.e1(stock.gl_1);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp2 = stock.gl_1;
      // Inline function 'kotlin.collections.set' call
      var value_0 = tmp1_safe_receiver - 1 | 0;
      counts.b3(tmp2, value_0);
    }
    var tmp_0 = arrayListOf([part]);
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp$ret$23 = new Float64Array([capacity($this, stock, s) - need]);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_3 = new Triple(stock, tmp_0, tmp$ret$23);
    open.e(element_3);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(open, 10));
  var _iterator__ex2g4s_4 = open.g();
  while (_iterator__ex2g4s_4.h()) {
    var item = _iterator__ex2g4s_4.i();
    var tmp$ret$27 = to(item.ze_1, toList_0(item.af_1));
    destination_0.e(tmp$ret$27);
  }
  return new Run(destination_0, remaining);
}
function compare_0($this, a, b, stocks) {
  var ua = sum(a.su_1.g1());
  var ub = sum(b.su_1.g1());
  if (!(ua === ub))
    return compareTo(ua, ub);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = stocks.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!element.kl_1) {
      destination.e(element);
    }
  }
  // Inline function 'kotlin.let' call
  var tmp;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!destination.n()) {
    var tmp$ret$6;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_0;
      if (isInterface(destination, Collection)) {
        tmp_0 = destination.n();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$6 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = destination.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (!(element_0.jl_1 > 0)) {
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
  var pos = s.ou_1;
  if (s.ou_1 > 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element = s.ou_1 - s.nu_1 / 2;
    cuts.e(element);
  }
  var usableEnd = stock.hl_1 - s.pu_1;
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = LinearOptimizer$layout$lambda;
  var tmp$ret$2 = new sam$kotlin_Comparator$0_7(tmp);
  var _iterator__ex2g4s = sortedWith(parts, tmp$ret$2).g();
  while (_iterator__ex2g4s.h()) {
    var part = _iterator__ex2g4s.i();
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = new BarPiece(part.wk_1, part.zk_1, pos, part.xk_1);
    pieces.e(element_0);
    pos = pos + part.xk_1;
    if (usableEnd - pos > 1.0E-6) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = pos + s.nu_1 / 2;
      cuts.e(element_1);
    }
    pos = pos + s.nu_1;
  }
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = stock.hl_1 - s.pu_1 - pos;
  var leftover = Math.max(0.0, b);
  // Inline function 'kotlin.takeIf' call
  var tmp_0;
  if (leftover + 1.0E-6 >= s.qu_1) {
    tmp_0 = leftover;
  } else {
    tmp_0 = null;
  }
  var reusable = tmp_0;
  return new BarLayout(stock, pieces, cuts, leftover, reusable);
}
function sam$kotlin_Comparator$0_3(function_0) {
  this.tu_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_3).h9 = function (a, b) {
  return this.tu_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).s1 = function () {
  return this.tu_1;
};
protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sam$kotlin_Comparator$0_4(function_0) {
  this.uu_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_4).h9 = function (a, b) {
  return this.uu_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).s1 = function () {
  return this.uu_1;
};
protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sam$kotlin_Comparator$0_5(function_0) {
  this.vu_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_5).h9 = function (a, b) {
  return this.vu_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).s1 = function () {
  return this.vu_1;
};
protoOf(sam$kotlin_Comparator$0_5).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sam$kotlin_Comparator$0_6(function_0) {
  this.wu_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_6).h9 = function (a, b) {
  return this.wu_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).s1 = function () {
  return this.wu_1;
};
protoOf(sam$kotlin_Comparator$0_6).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sam$kotlin_Comparator$0_7(function_0) {
  this.xu_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_7).h9 = function (a, b) {
  return this.xu_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).s1 = function () {
  return this.xu_1;
};
protoOf(sam$kotlin_Comparator$0_7).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function LinearOptimizer$optimize$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.a1() == null;
  var tmp$ret$2 = b.a1() == null;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer$stockOrder$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.kl_1;
  var tmp$ret$2 = a.kl_1;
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
      var tmp_0 = b.hl_1;
      var tmp$ret$2 = a.hl_1;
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
      var tmp_0 = a.gl_1;
      var tmp$ret$2 = b.gl_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function LinearOptimizer$fillBar$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.xk_1;
  var tmp$ret$2 = a.xk_1;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer$runFirstFitDecreasing$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.xk_1;
  var tmp$ret$2 = a.xk_1;
  return compareValues(tmp, tmp$ret$2);
}
function compare$material(costMode, r) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = r.ru_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    var st = element.va();
    sum = tmp + (costMode ? st.jl_1 : st.kl_1 ? 0.0 : st.hl_1);
  }
  return sum;
}
function compare$longestLeftover(r) {
  var tmp0 = r.ru_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = tmp0.g();
    if (!iterator.h()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var destruct = iterator.i();
    var st = destruct.va();
    var ps = destruct.wa();
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = ps.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = sum;
      sum = tmp + element.xk_1;
    }
    var tmp$ret$2 = sum;
    var maxValue = st.hl_1 - tmp$ret$2;
    while (iterator.h()) {
      var destruct_0 = iterator.i();
      var st_0 = destruct_0.va();
      var ps_0 = destruct_0.wa();
      // Inline function 'kotlin.collections.sumOf' call
      var sum_0 = 0;
      var _iterator__ex2g4s_0 = ps_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        var tmp_0 = sum_0;
        sum_0 = tmp_0 + element_0.xk_1;
      }
      var tmp$ret$5 = sum_0;
      var v = st_0.hl_1 - tmp$ret$5;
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
  var tmp = b.xk_1;
  var tmp$ret$2 = a.xk_1;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer() {
  this.tk_1 = 10.0;
  this.uk_1 = 2000000;
}
protoOf(LinearOptimizer).vk = function (stocks, parts, settings) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(parts, Collection)) {
      tmp = parts.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = parts.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!(element.al_1 == null)) {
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
  var _iterator__ex2g4s_0 = stocks.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    this_0.b3(element_0.gl_1, element_0.il_1);
  }
  var left = this_0;
  var bars = ArrayList_init_$Create$();
  var unplaced = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_1 = parts.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_1 = _iterator__ex2g4s_1.i();
    var key = element_1.al_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.e1(key);
    var tmp_0;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.b3(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    var list = tmp_0;
    list.e(element_1);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  var this_1 = destination.h1();
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = LinearOptimizer$optimize$lambda;
  var tmp$ret$12 = new sam$kotlin_Comparator$0_3(tmp_1);
  var _iterator__ex2g4s_2 = sortedWith(this_1, tmp$ret$12).g();
  $l$loop: while (_iterator__ex2g4s_2.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_2.i();
    // Inline function 'kotlin.collections.component1' call
    var material = _destruct__k2r9zo.a1();
    // Inline function 'kotlin.collections.component2' call
    var group = _destruct__k2r9zo.b1();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = stocks.g();
    while (_iterator__ex2g4s_3.h()) {
      var element_2 = _iterator__ex2g4s_3.i();
      if (material == null || element_2.ll_1 === material) {
        destination_0.e(element_2);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_4 = destination_0.g();
    while (_iterator__ex2g4s_4.h()) {
      var item = _iterator__ex2g4s_4.i();
      var tmp$ret$20 = item.mu(VOID, VOID, left.e1(item.gl_1));
      destination_1.e(tmp$ret$20);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_1.g();
    while (_iterator__ex2g4s_5.h()) {
      var element_3 = _iterator__ex2g4s_5.i();
      if (element_3.il_1 == null || element_3.il_1 > 0) {
        destination_2.e(element_3);
      }
    }
    var candidates = destination_2;
    if (candidates.n()) {
      var tmp_2;
      var tmp$ret$24;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(stocks, Collection)) {
          tmp_3 = stocks.n();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$24 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_6 = stocks.g();
        while (_iterator__ex2g4s_6.h()) {
          var element_4 = _iterator__ex2g4s_6.i();
          if (material == null || element_4.ll_1 === material) {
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
      var _iterator__ex2g4s_7 = group.g();
      while (_iterator__ex2g4s_7.h()) {
        var element_5 = _iterator__ex2g4s_7.i();
        if (element_5.yk_1 > 0) {
          destination_3.e(element_5);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_3, 10));
      var _iterator__ex2g4s_8 = destination_3.g();
      while (_iterator__ex2g4s_8.h()) {
        var item_0 = _iterator__ex2g4s_8.i();
        var tmp$ret$31 = new UnplacedPart(item_0.wk_1, item_0.zk_1, item_0.yk_1, reason);
        destination_4.e(tmp$ret$31);
      }
      // Inline function 'kotlin.collections.plusAssign' call
      addAll(unplaced, destination_4);
      continue $l$loop;
    }
    var result = optimizeGroup(this, candidates, group, settings);
    var _iterator__ex2g4s_9 = result.bl_1.g();
    while (_iterator__ex2g4s_9.h()) {
      var bar = _iterator__ex2g4s_9.i();
      var tmp0_safe_receiver = left.e1(bar.ml_1.gl_1);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp2 = bar.ml_1.gl_1;
        // Inline function 'kotlin.collections.set' call
        var value_0 = tmp0_safe_receiver - 1 | 0;
        left.b3(tmp2, value_0);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var elements = result.bl_1;
    addAll(bars, elements);
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_0 = result.cl_1;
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
function Companion_13() {
  Companion_instance_13 = this;
  this.yu_1 = new Edges();
  this.zu_1 = new Edges(true, true, true, true);
}
var Companion_instance_13;
function Companion_getInstance_13() {
  if (Companion_instance_13 == null)
    new Companion_13();
  return Companion_instance_13;
}
function Edges(length1, length2, width1, width2) {
  Companion_getInstance_13();
  length1 = length1 === VOID ? false : length1;
  length2 = length2 === VOID ? false : length2;
  width1 = width1 === VOID ? false : width1;
  width2 = width2 === VOID ? false : width2;
  this.av_1 = length1;
  this.bv_1 = length2;
  this.cv_1 = width1;
  this.dv_1 = width2;
}
protoOf(Edges).ev = function () {
  return (this.av_1 ? 1 : 0) + (this.bv_1 ? 1 : 0) | 0;
};
protoOf(Edges).fv = function () {
  return (this.cv_1 ? 1 : 0) + (this.dv_1 ? 1 : 0) | 0;
};
protoOf(Edges).gv = function () {
  return this.ev() + this.fv() | 0;
};
protoOf(Edges).toString = function () {
  return 'Edges(length1=' + this.av_1 + ', length2=' + this.bv_1 + ', width1=' + this.cv_1 + ', width2=' + this.dv_1 + ')';
};
protoOf(Edges).hashCode = function () {
  var result = getBooleanHashCode(this.av_1);
  result = imul_0(result, 31) + getBooleanHashCode(this.bv_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.cv_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.dv_1) | 0;
  return result;
};
protoOf(Edges).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Edges))
    return false;
  if (!(this.av_1 === other.av_1))
    return false;
  if (!(this.bv_1 === other.bv_1))
    return false;
  if (!(this.cv_1 === other.cv_1))
    return false;
  if (!(this.dv_1 === other.dv_1))
    return false;
  return true;
};
function SheetStock(id, length, width, quantity, costPerSheet, grain, isOffcut, material) {
  quantity = quantity === VOID ? null : quantity;
  costPerSheet = costPerSheet === VOID ? 0.0 : costPerSheet;
  grain = grain === VOID ? Grain_NONE_getInstance() : grain;
  isOffcut = isOffcut === VOID ? false : isOffcut;
  material = material === VOID ? '' : material;
  this.mj_1 = id;
  this.nj_1 = length;
  this.oj_1 = width;
  this.pj_1 = quantity;
  this.qj_1 = costPerSheet;
  this.rj_1 = grain;
  this.sj_1 = isOffcut;
  this.tj_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.nj_1 > 0 && this.oj_1 > 0)) {
    var message = 'Levha \xF6l\xE7\xFCleri pozitif olmal\u0131: ' + this.mj_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.pj_1 == null || this.pj_1 >= 0)) {
    var message_0 = 'Levha adedi negatif olamaz: ' + this.mj_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(SheetStock).hv = function (id, length, width, quantity, costPerSheet, grain, isOffcut, material) {
  return new SheetStock(id, length, width, quantity, costPerSheet, grain, isOffcut, material);
};
protoOf(SheetStock).iv = function (id, length, width, quantity, costPerSheet, grain, isOffcut, material, $super) {
  id = id === VOID ? this.mj_1 : id;
  length = length === VOID ? this.nj_1 : length;
  width = width === VOID ? this.oj_1 : width;
  quantity = quantity === VOID ? this.pj_1 : quantity;
  costPerSheet = costPerSheet === VOID ? this.qj_1 : costPerSheet;
  grain = grain === VOID ? this.rj_1 : grain;
  isOffcut = isOffcut === VOID ? this.sj_1 : isOffcut;
  material = material === VOID ? this.tj_1 : material;
  return $super === VOID ? this.hv(id, length, width, quantity, costPerSheet, grain, isOffcut, material) : $super.hv.call(this, id, length, width, quantity, costPerSheet, grain, isOffcut, material);
};
protoOf(SheetStock).toString = function () {
  return 'SheetStock(id=' + this.mj_1 + ', length=' + this.nj_1 + ', width=' + this.oj_1 + ', quantity=' + this.pj_1 + ', costPerSheet=' + this.qj_1 + ', grain=' + this.rj_1.toString() + ', isOffcut=' + this.sj_1 + ', material=' + this.tj_1 + ')';
};
protoOf(SheetStock).hashCode = function () {
  var result = getStringHashCode(this.mj_1);
  result = imul_0(result, 31) + getNumberHashCode(this.nj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.oj_1) | 0;
  result = imul_0(result, 31) + (this.pj_1 == null ? 0 : this.pj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.qj_1) | 0;
  result = imul_0(result, 31) + this.rj_1.hashCode() | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.sj_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.tj_1) | 0;
  return result;
};
protoOf(SheetStock).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof SheetStock))
    return false;
  if (!(this.mj_1 === other.mj_1))
    return false;
  if (!equals(this.nj_1, other.nj_1))
    return false;
  if (!equals(this.oj_1, other.oj_1))
    return false;
  if (!(this.pj_1 == other.pj_1))
    return false;
  if (!equals(this.qj_1, other.qj_1))
    return false;
  if (!this.rj_1.equals(other.rj_1))
    return false;
  if (!(this.sj_1 === other.sj_1))
    return false;
  if (!(this.tj_1 === other.tj_1))
    return false;
  return true;
};
function PanelPart(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) {
  quantity = quantity === VOID ? 1 : quantity;
  label = label === VOID ? id : label;
  grain = grain === VOID ? Grain_NONE_getInstance() : grain;
  edges = edges === VOID ? Companion_getInstance_13().yu_1 : edges;
  material = material === VOID ? null : material;
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  pieces = pieces === VOID ? 1 : pieces;
  outlines = outlines === VOID ? emptyList() : outlines;
  shapeLength = shapeLength === VOID ? length : shapeLength;
  shapeWidth = shapeWidth === VOID ? width : shapeWidth;
  this.hi_1 = id;
  this.ii_1 = length;
  this.ji_1 = width;
  this.ki_1 = quantity;
  this.li_1 = label;
  this.mi_1 = grain;
  this.ni_1 = edges;
  this.oi_1 = material;
  this.pi_1 = shape;
  this.qi_1 = pieces;
  this.ri_1 = outlines;
  this.si_1 = shapeLength;
  this.ti_1 = shapeWidth;
  // Inline function 'kotlin.require' call
  if (!(this.ii_1 > 0 && this.ji_1 > 0)) {
    var message = 'Par\xE7a \xF6l\xE7\xFCleri pozitif olmal\u0131: ' + this.hi_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.ki_1 >= 0)) {
    var message_0 = 'Par\xE7a adedi negatif olamaz: ' + this.hi_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  // Inline function 'kotlin.require' call
  if (!(this.qi_1 >= 1)) {
    var message_1 = 'Taslaktan en az bir par\xE7a \xE7\u0131kmal\u0131: ' + this.hi_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
  }
}
protoOf(PanelPart).jv = function (id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) {
  return new PanelPart(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth);
};
protoOf(PanelPart).kv = function (id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth, $super) {
  id = id === VOID ? this.hi_1 : id;
  length = length === VOID ? this.ii_1 : length;
  width = width === VOID ? this.ji_1 : width;
  quantity = quantity === VOID ? this.ki_1 : quantity;
  label = label === VOID ? this.li_1 : label;
  grain = grain === VOID ? this.mi_1 : grain;
  edges = edges === VOID ? this.ni_1 : edges;
  material = material === VOID ? this.oi_1 : material;
  shape = shape === VOID ? this.pi_1 : shape;
  pieces = pieces === VOID ? this.qi_1 : pieces;
  outlines = outlines === VOID ? this.ri_1 : outlines;
  shapeLength = shapeLength === VOID ? this.si_1 : shapeLength;
  shapeWidth = shapeWidth === VOID ? this.ti_1 : shapeWidth;
  return $super === VOID ? this.jv(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) : $super.jv.call(this, id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth);
};
protoOf(PanelPart).toString = function () {
  return 'PanelPart(id=' + this.hi_1 + ', length=' + this.ii_1 + ', width=' + this.ji_1 + ', quantity=' + this.ki_1 + ', label=' + this.li_1 + ', grain=' + this.mi_1.toString() + ', edges=' + this.ni_1.toString() + ', material=' + this.oi_1 + ', shape=' + this.pi_1.toString() + ', pieces=' + this.qi_1 + ', outlines=' + toString_1(this.ri_1) + ', shapeLength=' + this.si_1 + ', shapeWidth=' + this.ti_1 + ')';
};
protoOf(PanelPart).hashCode = function () {
  var result = getStringHashCode(this.hi_1);
  result = imul_0(result, 31) + getNumberHashCode(this.ii_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ji_1) | 0;
  result = imul_0(result, 31) + this.ki_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.li_1) | 0;
  result = imul_0(result, 31) + this.mi_1.hashCode() | 0;
  result = imul_0(result, 31) + this.ni_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.oi_1 == null ? 0 : getStringHashCode(this.oi_1)) | 0;
  result = imul_0(result, 31) + this.pi_1.hashCode() | 0;
  result = imul_0(result, 31) + this.qi_1 | 0;
  result = imul_0(result, 31) + hashCode_0(this.ri_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.si_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ti_1) | 0;
  return result;
};
protoOf(PanelPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelPart))
    return false;
  if (!(this.hi_1 === other.hi_1))
    return false;
  if (!equals(this.ii_1, other.ii_1))
    return false;
  if (!equals(this.ji_1, other.ji_1))
    return false;
  if (!(this.ki_1 === other.ki_1))
    return false;
  if (!(this.li_1 === other.li_1))
    return false;
  if (!this.mi_1.equals(other.mi_1))
    return false;
  if (!this.ni_1.equals(other.ni_1))
    return false;
  if (!(this.oi_1 == other.oi_1))
    return false;
  if (!this.pi_1.equals(other.pi_1))
    return false;
  if (!(this.qi_1 === other.qi_1))
    return false;
  if (!equals(this.ri_1, other.ri_1))
    return false;
  if (!equals(this.si_1, other.si_1))
    return false;
  if (!equals(this.ti_1, other.ti_1))
    return false;
  return true;
};
function Companion_14() {
}
protoOf(Companion_14).fi = function (value) {
  return new Trim(value, value, value, value);
};
var Companion_instance_14;
function Companion_getInstance_14() {
  return Companion_instance_14;
}
function Trim(left, right, top, bottom) {
  left = left === VOID ? 0.0 : left;
  right = right === VOID ? 0.0 : right;
  top = top === VOID ? 0.0 : top;
  bottom = bottom === VOID ? 0.0 : bottom;
  this.bu_1 = left;
  this.cu_1 = right;
  this.du_1 = top;
  this.eu_1 = bottom;
}
protoOf(Trim).toString = function () {
  return 'Trim(left=' + this.bu_1 + ', right=' + this.cu_1 + ', top=' + this.du_1 + ', bottom=' + this.eu_1 + ')';
};
protoOf(Trim).hashCode = function () {
  var result = getNumberHashCode(this.bu_1);
  result = imul_0(result, 31) + getNumberHashCode(this.cu_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.du_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.eu_1) | 0;
  return result;
};
protoOf(Trim).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Trim))
    return false;
  if (!equals(this.bu_1, other.bu_1))
    return false;
  if (!equals(this.cu_1, other.cu_1))
    return false;
  if (!equals(this.du_1, other.du_1))
    return false;
  if (!equals(this.eu_1, other.eu_1))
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
  this.it_1 = kerf;
  this.jt_1 = trim;
  this.kt_1 = minOffcutLength;
  this.lt_1 = minOffcutWidth;
  this.mt_1 = effort;
  this.nt_1 = seed;
  this.ot_1 = firstCut;
  this.pt_1 = priority;
  // Inline function 'kotlin.require' call
  if (!(this.it_1 >= 0)) {
    var message = 'Testere pay\u0131 negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(PanelSettings).lv = function (kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority) {
  return new PanelSettings(kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority);
};
protoOf(PanelSettings).mv = function (kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority, $super) {
  kerf = kerf === VOID ? this.it_1 : kerf;
  trim = trim === VOID ? this.jt_1 : trim;
  minOffcutLength = minOffcutLength === VOID ? this.kt_1 : minOffcutLength;
  minOffcutWidth = minOffcutWidth === VOID ? this.lt_1 : minOffcutWidth;
  effort = effort === VOID ? this.mt_1 : effort;
  seed = seed === VOID ? this.nt_1 : seed;
  firstCut = firstCut === VOID ? this.ot_1 : firstCut;
  priority = priority === VOID ? this.pt_1 : priority;
  return $super === VOID ? this.lv(kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority) : $super.lv.call(this, kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority);
};
protoOf(PanelSettings).toString = function () {
  return 'PanelSettings(kerf=' + this.it_1 + ', trim=' + this.jt_1.toString() + ', minOffcutLength=' + this.kt_1 + ', minOffcutWidth=' + this.lt_1 + ', effort=' + this.mt_1.toString() + ', seed=' + this.nt_1.toString() + ', firstCut=' + toString_0(this.ot_1) + ', priority=' + this.pt_1.toString() + ')';
};
protoOf(PanelSettings).hashCode = function () {
  var result = getNumberHashCode(this.it_1);
  result = imul_0(result, 31) + this.jt_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.kt_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.lt_1) | 0;
  result = imul_0(result, 31) + this.mt_1.hashCode() | 0;
  result = imul_0(result, 31) + this.nt_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.ot_1 == null ? 0 : this.ot_1.hashCode()) | 0;
  result = imul_0(result, 31) + this.pt_1.hashCode() | 0;
  return result;
};
protoOf(PanelSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelSettings))
    return false;
  if (!equals(this.it_1, other.it_1))
    return false;
  if (!this.jt_1.equals(other.jt_1))
    return false;
  if (!equals(this.kt_1, other.kt_1))
    return false;
  if (!equals(this.lt_1, other.lt_1))
    return false;
  if (!this.mt_1.equals(other.mt_1))
    return false;
  if (!equalsLong(this.nt_1, other.nt_1))
    return false;
  if (!equals(this.ot_1, other.ot_1))
    return false;
  if (!this.pt_1.equals(other.pt_1))
    return false;
  return true;
};
function Placement(partId, label, x, y, length, width, rotated, shape, pieces, outlines, shapeLength, shapeWidth) {
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  pieces = pieces === VOID ? 1 : pieces;
  outlines = outlines === VOID ? emptyList() : outlines;
  shapeLength = shapeLength === VOID ? rotated ? width : length : shapeLength;
  shapeWidth = shapeWidth === VOID ? rotated ? length : width : shapeWidth;
  this.uj_1 = partId;
  this.vj_1 = label;
  this.wj_1 = x;
  this.xj_1 = y;
  this.yj_1 = length;
  this.zj_1 = width;
  this.ak_1 = rotated;
  this.bk_1 = shape;
  this.ck_1 = pieces;
  this.dk_1 = outlines;
  this.ek_1 = shapeLength;
  this.fk_1 = shapeWidth;
}
protoOf(Placement).toString = function () {
  return 'Placement(partId=' + this.uj_1 + ', label=' + this.vj_1 + ', x=' + this.wj_1 + ', y=' + this.xj_1 + ', length=' + this.yj_1 + ', width=' + this.zj_1 + ', rotated=' + this.ak_1 + ', shape=' + this.bk_1.toString() + ', pieces=' + this.ck_1 + ', outlines=' + toString_1(this.dk_1) + ', shapeLength=' + this.ek_1 + ', shapeWidth=' + this.fk_1 + ')';
};
protoOf(Placement).hashCode = function () {
  var result = getStringHashCode(this.uj_1);
  result = imul_0(result, 31) + getStringHashCode(this.vj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.wj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.xj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.yj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.zj_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.ak_1) | 0;
  result = imul_0(result, 31) + this.bk_1.hashCode() | 0;
  result = imul_0(result, 31) + this.ck_1 | 0;
  result = imul_0(result, 31) + hashCode_0(this.dk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ek_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fk_1) | 0;
  return result;
};
protoOf(Placement).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Placement))
    return false;
  if (!(this.uj_1 === other.uj_1))
    return false;
  if (!(this.vj_1 === other.vj_1))
    return false;
  if (!equals(this.wj_1, other.wj_1))
    return false;
  if (!equals(this.xj_1, other.xj_1))
    return false;
  if (!equals(this.yj_1, other.yj_1))
    return false;
  if (!equals(this.zj_1, other.zj_1))
    return false;
  if (!(this.ak_1 === other.ak_1))
    return false;
  if (!this.bk_1.equals(other.bk_1))
    return false;
  if (!(this.ck_1 === other.ck_1))
    return false;
  if (!equals(this.dk_1, other.dk_1))
    return false;
  if (!equals(this.ek_1, other.ek_1))
    return false;
  if (!equals(this.fk_1, other.fk_1))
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
  this.gk_1 = order;
  this.hk_1 = direction;
  this.ik_1 = position;
  this.jk_1 = from;
  this.kk_1 = to;
  this.lk_1 = stage;
  this.mk_1 = pieceStart;
  this.nk_1 = pieceEnd;
  this.ok_1 = strip;
}
protoOf(Cut).a = function () {
  return this.kk_1 - this.jk_1;
};
protoOf(Cut).toString = function () {
  return 'Cut(order=' + this.gk_1 + ', direction=' + this.hk_1.toString() + ', position=' + this.ik_1 + ', from=' + this.jk_1 + ', to=' + this.kk_1 + ', stage=' + this.lk_1 + ', pieceStart=' + this.mk_1 + ', pieceEnd=' + this.nk_1 + ', strip=' + this.ok_1 + ')';
};
protoOf(Cut).hashCode = function () {
  var result = this.gk_1;
  result = imul_0(result, 31) + this.hk_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ik_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.jk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.kk_1) | 0;
  result = imul_0(result, 31) + this.lk_1 | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.mk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.nk_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ok_1) | 0;
  return result;
};
protoOf(Cut).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Cut))
    return false;
  if (!(this.gk_1 === other.gk_1))
    return false;
  if (!this.hk_1.equals(other.hk_1))
    return false;
  if (!equals(this.ik_1, other.ik_1))
    return false;
  if (!equals(this.jk_1, other.jk_1))
    return false;
  if (!equals(this.kk_1, other.kk_1))
    return false;
  if (!(this.lk_1 === other.lk_1))
    return false;
  if (!equals(this.mk_1, other.mk_1))
    return false;
  if (!equals(this.nk_1, other.nk_1))
    return false;
  if (!equals(this.ok_1, other.ok_1))
    return false;
  return true;
};
function Offcut(x, y, length, width) {
  this.cj_1 = x;
  this.dj_1 = y;
  this.ej_1 = length;
  this.fj_1 = width;
}
protoOf(Offcut).gj = function () {
  return this.ej_1 * this.fj_1;
};
protoOf(Offcut).toString = function () {
  return 'Offcut(x=' + this.cj_1 + ', y=' + this.dj_1 + ', length=' + this.ej_1 + ', width=' + this.fj_1 + ')';
};
protoOf(Offcut).hashCode = function () {
  var result = getNumberHashCode(this.cj_1);
  result = imul_0(result, 31) + getNumberHashCode(this.dj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ej_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fj_1) | 0;
  return result;
};
protoOf(Offcut).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Offcut))
    return false;
  if (!equals(this.cj_1, other.cj_1))
    return false;
  if (!equals(this.dj_1, other.dj_1))
    return false;
  if (!equals(this.ej_1, other.ej_1))
    return false;
  if (!equals(this.fj_1, other.fj_1))
    return false;
  return true;
};
function SheetLayout(stock, placements, cuts, offcuts) {
  this.hj_1 = stock;
  this.ij_1 = placements;
  this.jj_1 = cuts;
  this.kj_1 = offcuts;
}
protoOf(SheetLayout).gj = function () {
  return this.hj_1.nj_1 * this.hj_1.oj_1;
};
protoOf(SheetLayout).aj = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ij_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + get_area(element);
  }
  return sum;
};
protoOf(SheetLayout).yi = function () {
  return this.aj() / this.gj();
};
protoOf(SheetLayout).nv = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.jj_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.a();
  }
  return sum;
};
protoOf(SheetLayout).toString = function () {
  return 'SheetLayout(stock=' + this.hj_1.toString() + ', placements=' + toString_1(this.ij_1) + ', cuts=' + toString_1(this.jj_1) + ', offcuts=' + toString_1(this.kj_1) + ')';
};
protoOf(SheetLayout).hashCode = function () {
  var result = this.hj_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.ij_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.jj_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.kj_1) | 0;
  return result;
};
protoOf(SheetLayout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof SheetLayout))
    return false;
  if (!this.hj_1.equals(other.hj_1))
    return false;
  if (!equals(this.ij_1, other.ij_1))
    return false;
  if (!equals(this.jj_1, other.jj_1))
    return false;
  if (!equals(this.kj_1, other.kj_1))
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
  this.pk_1 = partId;
  this.qk_1 = label;
  this.rk_1 = count;
  this.sk_1 = reason;
}
protoOf(UnplacedPart).toString = function () {
  return 'UnplacedPart(partId=' + this.pk_1 + ', label=' + this.qk_1 + ', count=' + this.rk_1 + ', reason=' + this.sk_1.toString() + ')';
};
protoOf(UnplacedPart).hashCode = function () {
  var result = getStringHashCode(this.pk_1);
  result = imul_0(result, 31) + getStringHashCode(this.qk_1) | 0;
  result = imul_0(result, 31) + this.rk_1 | 0;
  result = imul_0(result, 31) + this.sk_1.hashCode() | 0;
  return result;
};
protoOf(UnplacedPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof UnplacedPart))
    return false;
  if (!(this.pk_1 === other.pk_1))
    return false;
  if (!(this.qk_1 === other.qk_1))
    return false;
  if (!(this.rk_1 === other.rk_1))
    return false;
  if (!this.sk_1.equals(other.sk_1))
    return false;
  return true;
};
function PanelResult(sheets, unplaced, edgeBandingLength) {
  this.ui_1 = sheets;
  this.vi_1 = unplaced;
  this.wi_1 = edgeBandingLength;
}
protoOf(PanelResult).xi = function () {
  return this.ui_1.j();
};
protoOf(PanelResult).zi = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ui_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.gj();
  }
  return sum;
};
protoOf(PanelResult).aj = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ui_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.aj();
  }
  return sum;
};
protoOf(PanelResult).yi = function () {
  return this.zi() > 0 ? this.aj() / this.zi() : 0.0;
};
protoOf(PanelResult).lj = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ui_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.nv();
  }
  return sum;
};
protoOf(PanelResult).bj = function () {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = this.ui_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var list = element.kj_1;
    addAll(destination, list);
  }
  return destination;
};
protoOf(PanelResult).toString = function () {
  return 'PanelResult(sheets=' + toString_1(this.ui_1) + ', unplaced=' + toString_1(this.vi_1) + ', edgeBandingLength=' + this.wi_1 + ')';
};
protoOf(PanelResult).hashCode = function () {
  var result = hashCode_0(this.ui_1);
  result = imul_0(result, 31) + hashCode_0(this.vi_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.wi_1) | 0;
  return result;
};
protoOf(PanelResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelResult))
    return false;
  if (!equals(this.ui_1, other.ui_1))
    return false;
  if (!equals(this.vi_1, other.vi_1))
    return false;
  if (!equals(this.wi_1, other.wi_1))
    return false;
  return true;
};
function EdgeBanding() {
}
protoOf(EdgeBanding).ov = function (parts, allowancePerEdge) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = parts.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.ki_1 * (Shapes_instance.pv(element.pi_1, element.ii_1, element.ji_1, element.ni_1) + Shapes_instance.qv(element.pi_1, element.ni_1) * allowancePerEdge);
  }
  return sum;
};
protoOf(EdgeBanding).rv = function (parts, allowancePerEdge, $super) {
  allowancePerEdge = allowancePerEdge === VOID ? 0.0 : allowancePerEdge;
  return $super === VOID ? this.ov(parts, allowancePerEdge) : $super.ov.call(this, parts, allowancePerEdge);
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
  var _iterator__ex2g4s = stocks.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.pj_1 == null || element.pj_1 > 0) {
      destination.e(element);
    }
  }
  var usableStocks = destination;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(usableStocks, 10));
  var _iterator__ex2g4s_0 = usableStocks.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    var tmp$ret$5 = new GuillotineSheet(item, settings);
    destination_0.e(tmp$ret$5);
  }
  var probes = destination_0;
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = parts.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_0 = _iterator__ex2g4s_1.i();
    var tmp = Shapes_instance;
    var list = tmp.sv(element_0, settings.it_1, PanelOptimizer$optimizeGroup$lambda(probes));
    addAll(destination_1, list);
  }
  var blanks = destination_1;
  var fitting = ArrayList_init_$Create$();
  var tooLarge = ArrayList_init_$Create$();
  var _iterator__ex2g4s_2 = blanks.g();
  while (_iterator__ex2g4s_2.h()) {
    var part = _iterator__ex2g4s_2.i();
    var tmp$ret$9;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(probes, Collection)) {
        tmp_0 = probes.n();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$9 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_3 = probes.g();
      while (_iterator__ex2g4s_3.h()) {
        var element_1 = _iterator__ex2g4s_3.i();
        if (element_1.hu(part)) {
          tmp$ret$9 = true;
          break $l$block_0;
        }
      }
      tmp$ret$9 = false;
    }
    var fits = tmp$ret$9;
    // Inline function 'kotlin.repeat' call
    var times = part.ki_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (fits) {
          // Inline function 'kotlin.collections.plusAssign' call
          fitting.e(part);
        } else {
          // Inline function 'kotlin.collections.plusAssign' call
          tooLarge.e(part);
        }
      }
       while (inductionVariable < times);
  }
  var plan_0 = plan(settings.mt_1);
  var best = {_v: null};
  var judge = new Search(usableStocks, settings);
  var tmp_1;
  if (settings.ot_1 == null) {
    tmp_1 = listOf_0([null, CutDirection_ALONG_LENGTH_getInstance(), CutDirection_ALONG_WIDTH_getInstance()]);
  } else {
    tmp_1 = listOf(settings.ot_1);
  }
  var variants = tmp_1;
  if (fitting.n()) {
    optimizeGroup$consider(best, judge, new Solution(emptyList(), emptyList()));
  } else {
    var _iterator__ex2g4s_4 = variants.g();
    search: while (_iterator__ex2g4s_4.h()) {
      var variant = _iterator__ex2g4s_4.i();
      var search = new Search(usableStocks, settings.mv(VOID, VOID, VOID, VOID, VOID, VOID, variant));
      var _iterator__ex2g4s_5 = plan_0.tv_1.g();
      while (_iterator__ex2g4s_5.h()) {
        var order = _iterator__ex2g4s_5.i();
        var sorted = sortParts(fitting, order);
        var _iterator__ex2g4s_6 = plan_0.uv_1.g();
        while (_iterator__ex2g4s_6.h()) {
          var choice = _iterator__ex2g4s_6.i();
          var _iterator__ex2g4s_7 = plan_0.vv_1.g();
          while (_iterator__ex2g4s_7.h()) {
            var split = _iterator__ex2g4s_7.i();
            optimizeGroup$consider(best, judge, search.cw(sorted, choice, split));
            if (shouldStop())
              break search;
          }
        }
      }
      if (plan_0.wv_1) {
        var tmp0_safe_receiver = search.dw(fitting, plan_0, shouldStop);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          optimizeGroup$consider(best, judge, tmp0_safe_receiver);
        }
      }
      var random_0 = Random_0(settings.nt_1);
      var inductionVariable_0 = 0;
      var last = plan_0.xv_1;
      if (inductionVariable_0 < last)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (shouldStop())
            break search;
          var perturbed = perturb($this, sortParts(fitting, random(plan_0.tv_1, random_0)), random_0);
          optimizeGroup$consider(best, judge, search.cw(perturbed, random(plan_0.uv_1, random_0), random(plan_0.vv_1, random_0)));
        }
         while (inductionVariable_0 < last);
    }
  }
  var solution = ensureNotNull(best._v);
  var unplaced = plus(group($this, tooLarge, UnplacedReason_TOO_LARGE_getInstance()), group($this, solution.fw_1, UnplacedReason_NO_STOCK_LEFT_getInstance()));
  return new PanelResult(solution.ew_1, unplaced, EdgeBanding_instance.rv(parts));
}
function group($this, parts, reason) {
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s = parts.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var key = element.hi_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.e1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.b3(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var list = tmp;
    list.e(element);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(destination.j());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_0 = destination.h1().g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.collections.component1' call
    var id = item.a1();
    // Inline function 'kotlin.collections.component2' call
    var list_0 = item.b1();
    var tmp_0 = first(list_0).li_1;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s_1 = list_0.g();
    while (_iterator__ex2g4s_1.h()) {
      var element_0 = _iterator__ex2g4s_1.i();
      var tmp_1 = sum;
      sum = tmp_1 + element_0.qi_1 | 0;
    }
    var tmp$ret$11 = sum;
    var tmp$ret$8 = new UnplacedPart(id, tmp_0, tmp$ret$11, reason);
    destination_0.e(tmp$ret$8);
  }
  return destination_0;
}
function perturb($this, list, random) {
  if (list.j() < 2)
    return list;
  var out = toMutableList(list);
  // Inline function 'kotlin.math.max' call
  var b = out.j() / 4 | 0;
  // Inline function 'kotlin.repeat' call
  var times = Math.max(1, b);
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var i = random.r(out.j());
      var tmp0 = out.j() - 1 | 0;
      // Inline function 'kotlin.math.min' call
      var b_0 = (i + 1 | 0) + random.r(3) | 0;
      var j = Math.min(tmp0, b_0);
      var tmp = out.o(i);
      out.b2(i, out.o(j));
      out.b2(j, tmp);
    }
     while (inductionVariable < times);
  return out;
}
function sam$kotlin_Comparator$0_8(function_0) {
  this.jw_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_8).h9 = function (a, b) {
  return this.jw_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).s1 = function () {
  return this.jw_1;
};
protoOf(sam$kotlin_Comparator$0_8).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function PanelOptimizer$optimize$lambda() {
  return false;
}
function PanelOptimizer$optimize$lambda_0(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.a1() == null;
  var tmp$ret$2 = b.a1() == null;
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
        tmp = tmp0.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.hu(b)) {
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
  if (current == null || judge.kw(candidate, current) < 0) {
    best._v = candidate;
  }
}
function PanelOptimizer() {
}
protoOf(PanelOptimizer).lw = function (stocks, parts, settings, shouldStop) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(parts, Collection)) {
      tmp = parts.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = parts.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!(element.oi_1 == null)) {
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
  var _iterator__ex2g4s_0 = stocks.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    this_0.b3(element_0.mj_1, element_0.pj_1);
  }
  var left = this_0;
  var sheets = ArrayList_init_$Create$();
  var unplaced = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_1 = parts.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_1 = _iterator__ex2g4s_1.i();
    var key = element_1.oi_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.e1(key);
    var tmp_0;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.b3(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    var list = tmp_0;
    list.e(element_1);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  var this_1 = destination.h1();
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = PanelOptimizer$optimize$lambda_0;
  var tmp$ret$12 = new sam$kotlin_Comparator$0_8(tmp_1);
  var groups = sortedWith(this_1, tmp$ret$12);
  var _iterator__ex2g4s_2 = groups.g();
  $l$loop: while (_iterator__ex2g4s_2.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_2.i();
    // Inline function 'kotlin.collections.component1' call
    var material = _destruct__k2r9zo.a1();
    // Inline function 'kotlin.collections.component2' call
    var group_0 = _destruct__k2r9zo.b1();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = stocks.g();
    while (_iterator__ex2g4s_3.h()) {
      var element_2 = _iterator__ex2g4s_3.i();
      if (material == null || element_2.tj_1 === material) {
        destination_0.e(element_2);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_4 = destination_0.g();
    while (_iterator__ex2g4s_4.h()) {
      var item = _iterator__ex2g4s_4.i();
      var tmp$ret$20 = item.iv(VOID, VOID, VOID, left.e1(item.mj_1));
      destination_1.e(tmp$ret$20);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_1.g();
    while (_iterator__ex2g4s_5.h()) {
      var element_3 = _iterator__ex2g4s_5.i();
      if (element_3.pj_1 == null || element_3.pj_1 > 0) {
        destination_2.e(element_3);
      }
    }
    var candidates = destination_2;
    if (candidates.n()) {
      var tmp_2;
      var tmp$ret$24;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(stocks, Collection)) {
          tmp_3 = stocks.n();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$24 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_6 = stocks.g();
        while (_iterator__ex2g4s_6.h()) {
          var element_4 = _iterator__ex2g4s_6.i();
          if (material == null || element_4.tj_1 === material) {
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
      var _iterator__ex2g4s_7 = group_0.g();
      while (_iterator__ex2g4s_7.h()) {
        var element_5 = _iterator__ex2g4s_7.i();
        // Inline function 'kotlin.collections.List' call
        // Inline function 'kotlin.collections.MutableList' call
        var size = element_5.ki_1;
        var list_0 = ArrayList_init_$Create$_0(size);
        // Inline function 'kotlin.repeat' call
        var inductionVariable = 0;
        if (inductionVariable < size)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            list_0.e(element_5);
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
    var _iterator__ex2g4s_8 = result.ui_1.g();
    while (_iterator__ex2g4s_8.h()) {
      var sheet = _iterator__ex2g4s_8.i();
      var tmp0_safe_receiver = left.e1(sheet.hj_1.mj_1);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp2 = sheet.hj_1.mj_1;
        // Inline function 'kotlin.collections.set' call
        var value_0 = tmp0_safe_receiver - 1 | 0;
        left.b3(tmp2, value_0);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_0 = result.ui_1;
    addAll(sheets, elements_0);
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_1 = result.vi_1;
    addAll(unplaced, elements_1);
  }
  return new PanelResult(sheets, unplaced, EdgeBanding_instance.rv(parts));
};
protoOf(PanelOptimizer).gi = function (stocks, parts, settings, shouldStop, $super) {
  settings = settings === VOID ? new PanelSettings() : settings;
  var tmp;
  if (shouldStop === VOID) {
    tmp = PanelOptimizer$optimize$lambda;
  } else {
    tmp = shouldStop;
  }
  shouldStop = tmp;
  return $super === VOID ? this.lw(stocks, parts, settings, shouldStop) : $super.lw.call(this, stocks, parts, settings, shouldStop);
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
  switch (order.j1_1) {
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
  this.tv_1 = orders;
  this.uv_1 = choices;
  this.vv_1 = splits;
  this.wv_1 = perSheet;
  this.xv_1 = randomRestarts;
}
function plan(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.j1_1) {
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
  this.ew_1 = sheets;
  this.fw_1 = outOfStock;
  var tmp = this;
  var tmp0 = this.ew_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = tmp0.g();
    if (!iterator.h()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var tmp0_0 = iterator.i().kj_1;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxOfOrNull' call
      var iterator_0 = tmp0_0.g();
      if (!iterator_0.h()) {
        tmp$ret$2 = null;
        break $l$block_0;
      }
      var maxValue = iterator_0.i().gj();
      while (iterator_0.h()) {
        var v = iterator_0.i().gj();
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = maxValue;
        maxValue = Math.max(a, v);
      }
      tmp$ret$2 = maxValue;
    }
    var tmp0_elvis_lhs = tmp$ret$2;
    var maxValue_0 = tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
    while (iterator.h()) {
      var tmp0_1 = iterator.i().kj_1;
      var tmp$ret$7;
      $l$block_1: {
        // Inline function 'kotlin.collections.maxOfOrNull' call
        var iterator_1 = tmp0_1.g();
        if (!iterator_1.h()) {
          tmp$ret$7 = null;
          break $l$block_1;
        }
        var maxValue_1 = iterator_1.i().gj();
        while (iterator_1.h()) {
          var v_0 = iterator_1.i().gj();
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
  tmp.gw_1 = tmp0_elvis_lhs_1 == null ? 0.0 : tmp0_elvis_lhs_1;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ew_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp_1 = sum;
    sum = tmp_1 + element.nv();
  }
  tmp_0.hw_1 = sum;
  var tmp_2 = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var _iterator__ex2g4s_0 = this.ew_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    var tmp_3 = sum_0;
    sum_0 = tmp_3 + element_0.jj_1.j() | 0;
  }
  tmp_2.iw_1 = sum_0;
}
function material($this, solution) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = solution.ew_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + ($this.bw_1 ? element.hj_1.qj_1 : element.hj_1.sj_1 ? 0.0 : element.gj());
  }
  return sum;
}
function better($this, a, b) {
  if (!(a.rs_1.sj_1 === b.rs_1.sj_1))
    return a.rs_1.sj_1;
  var ea = a.ct_1 / (a.rs_1.nj_1 * a.rs_1.oj_1);
  var eb = b.ct_1 / (b.rs_1.nj_1 * b.rs_1.oj_1);
  if (ea > eb + 1.0E-6)
    return true;
  if (ea < eb - 1.0E-6)
    return false;
  return a.ct_1 > b.ct_1 + 1.0E-6;
}
function initialCounts($this) {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = $this.yv_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    this_0.b3(element.mj_1, element.pj_1);
  }
  return this_0;
}
function available($this, counts, stock) {
  var left = counts.e1(stock.mj_1);
  return left == null || left > 0;
}
function consume($this, counts, stock) {
  var tmp0_elvis_lhs = counts.e1(stock.mj_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var left = tmp;
  var tmp2 = stock.mj_1;
  // Inline function 'kotlin.collections.set' call
  var value = left - 1 | 0;
  counts.b3(tmp2, value);
}
function sam$kotlin_Comparator$0_9(function_0) {
  this.mw_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_9).h9 = function (a, b) {
  return this.mw_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_9).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_9).s1 = function () {
  return this.mw_1;
};
protoOf(sam$kotlin_Comparator$0_9).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function Search$stockOrder$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.sj_1;
  var tmp$ret$2 = a.sj_1;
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
      var tmp_0 = b.nj_1 * b.oj_1;
      var tmp$ret$2 = a.nj_1 * a.oj_1;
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
      var tmp_0 = a.mj_1;
      var tmp$ret$2 = b.mj_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Search(stocks, settings) {
  this.yv_1 = stocks;
  this.zv_1 = settings;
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
  tmp.aw_1 = sortedWith(this.yv_1, tmp$ret$2);
  var tmp_3 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.yv_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!element.sj_1) {
      destination.e(element);
    }
  }
  // Inline function 'kotlin.let' call
  var tmp_4;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!destination.n()) {
    var tmp$ret$9;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_5;
      if (isInterface(destination, Collection)) {
        tmp_5 = destination.n();
      } else {
        tmp_5 = false;
      }
      if (tmp_5) {
        tmp$ret$9 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = destination.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (!(element_0.qj_1 > 0)) {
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
  tmp_3.bw_1 = tmp_4;
}
protoOf(Search).kw = function (a, b) {
  if (!(a.fw_1.j() === b.fw_1.j()))
    return compareTo(a.fw_1.j(), b.fw_1.j());
  var ma = material(this, a);
  var mb = material(this, b);
  if (ma < mb - 1.0E-6)
    return -1;
  if (ma > mb + 1.0E-6)
    return 1;
  if (this.zv_1.pt_1.equals(Priority_FEWEST_CUTS_getInstance()) && !(a.iw_1 === b.iw_1))
    return compareTo(a.iw_1, b.iw_1);
  if (a.gw_1 > b.gw_1 + 1.0E-6)
    return -1;
  if (a.gw_1 < b.gw_1 - 1.0E-6)
    return 1;
  return compareTo(a.hw_1, b.hw_1);
};
protoOf(Search).cw = function (ordered, choice, split) {
  var remaining = ordered;
  var counts = initialCounts(this);
  var sheets = ArrayList_init_$Create$();
  $l$loop_2: while (true) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!!remaining.n()) {
      break $l$loop_2;
    }
    var bestSheet = null;
    var bestMask = null;
    var _iterator__ex2g4s = this.aw_1.g();
    $l$loop_1: while (_iterator__ex2g4s.h()) {
      var stock = _iterator__ex2g4s.i();
      if (!available(this, counts, stock))
        continue $l$loop_1;
      var sheet = new GuillotineSheet(stock, this.zv_1);
      var mask = booleanArray(remaining.j());
      var inductionVariable = 0;
      var last = remaining.j() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (sheet.iu(remaining.o(i), choice, split)) {
            mask[i] = true;
          }
        }
         while (inductionVariable <= last);
      if (sheet.fu() === 0)
        continue $l$loop_1;
      if (bestSheet == null || better(this, sheet, bestSheet)) {
        bestSheet = sheet;
        bestMask = mask;
      }
    }
    if (bestSheet == null)
      break $l$loop_2;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = bestSheet.ku();
    sheets.e(element);
    consume(this, counts, bestSheet.rs_1);
    var mask_0 = ensureNotNull(bestMask);
    // Inline function 'kotlin.collections.filterIndexed' call
    var tmp0 = remaining;
    // Inline function 'kotlin.collections.filterIndexedTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = tmp0.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (!mask_0[checkIndexOverflow(_unary__edvuaz)]) {
        destination.e(item);
      }
    }
    remaining = destination;
  }
  return new Solution(sheets, remaining);
};
protoOf(Search).dw = function (parts, plan, shouldStop) {
  var remaining = parts;
  var counts = initialCounts(this);
  var sheets = ArrayList_init_$Create$();
  $l$loop_2: while (true) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!!remaining.n()) {
      break $l$loop_2;
    }
    if (shouldStop())
      return null;
    var bestSheet = null;
    var bestMask = null;
    var bestOrder = null;
    var _iterator__ex2g4s = this.aw_1.g();
    $l$loop_0: while (_iterator__ex2g4s.h()) {
      var stock = _iterator__ex2g4s.i();
      if (!available(this, counts, stock))
        continue $l$loop_0;
      var _iterator__ex2g4s_0 = plan.tv_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var order = _iterator__ex2g4s_0.i();
        var sorted = sortParts(remaining, order);
        var _iterator__ex2g4s_1 = plan.uv_1.g();
        while (_iterator__ex2g4s_1.h()) {
          var choice = _iterator__ex2g4s_1.i();
          var _iterator__ex2g4s_2 = plan.vv_1.g();
          $l$loop_1: while (_iterator__ex2g4s_2.h()) {
            var split = _iterator__ex2g4s_2.i();
            var sheet = new GuillotineSheet(stock, this.zv_1);
            var mask = booleanArray(sorted.j());
            var inductionVariable = 0;
            var last = sorted.j() - 1 | 0;
            if (inductionVariable <= last)
              do {
                var i = inductionVariable;
                inductionVariable = inductionVariable + 1 | 0;
                if (sheet.iu(sorted.o(i), choice, split)) {
                  mask[i] = true;
                }
              }
               while (inductionVariable <= last);
            if (sheet.fu() === 0)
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
    var element = bestSheet.ku();
    sheets.e(element);
    consume(this, counts, bestSheet.rs_1);
    var mask_0 = ensureNotNull(bestMask);
    // Inline function 'kotlin.collections.filterIndexed' call
    var tmp0 = ensureNotNull(bestOrder);
    // Inline function 'kotlin.collections.filterIndexedTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_3 = tmp0.g();
    while (_iterator__ex2g4s_3.h()) {
      var item = _iterator__ex2g4s_3.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (!mask_0[checkIndexOverflow(_unary__edvuaz)]) {
        destination.e(item);
      }
    }
    remaining = destination;
  }
  return new Solution(sheets, remaining);
};
function sam$kotlin_Comparator$0_10(function_0) {
  this.nw_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_10).h9 = function (a, b) {
  return this.nw_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_10).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_10).s1 = function () {
  return this.nw_1;
};
protoOf(sam$kotlin_Comparator$0_10).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sortParts$lambda(p) {
  return p.ii_1 * p.ji_1;
}
function sortParts$lambda_0(p) {
  var tmp0 = p.ii_1;
  // Inline function 'kotlin.math.max' call
  var b = p.ji_1;
  return Math.max(tmp0, b);
}
function sortParts$lambda_1(p) {
  var tmp0 = p.ii_1;
  // Inline function 'kotlin.math.min' call
  var b = p.ji_1;
  return Math.min(tmp0, b);
}
function sortParts$lambda_2(p) {
  return p.ii_1 + p.ji_1;
}
function sortParts$lambda_3(p) {
  return p.ii_1;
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
      var tmp_0 = b.ii_1 * b.ji_1;
      var tmp$ret$2 = a.ii_1 * a.ji_1;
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
      var tmp0 = b.ii_1;
      // Inline function 'kotlin.math.max' call
      var b_0 = b.ji_1;
      var tmp_0 = Math.max(tmp0, b_0);
      var tmp0_0 = a.ii_1;
      // Inline function 'kotlin.math.max' call
      var b_1 = a.ji_1;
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
      var tmp_0 = a.hi_1;
      var tmp$ret$2 = b.hi_1;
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
  this.ow_1 = x;
  this.pw_1 = y;
}
protoOf(Point).toString = function () {
  return 'Point(x=' + this.ow_1 + ', y=' + this.pw_1 + ')';
};
protoOf(Point).hashCode = function () {
  var result = getNumberHashCode(this.ow_1);
  result = imul_0(result, 31) + getNumberHashCode(this.pw_1) | 0;
  return result;
};
protoOf(Point).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Point))
    return false;
  if (!equals(this.ow_1, other.ow_1))
    return false;
  if (!equals(this.pw_1, other.pw_1))
    return false;
  return true;
};
function Blank(length, width, outlines) {
  this.qw_1 = length;
  this.rw_1 = width;
  this.sw_1 = outlines;
}
protoOf(Blank).toString = function () {
  return 'Blank(length=' + this.qw_1 + ', width=' + this.rw_1 + ', outlines=' + toString_1(this.sw_1) + ')';
};
protoOf(Blank).hashCode = function () {
  var result = getNumberHashCode(this.qw_1);
  result = imul_0(result, 31) + getNumberHashCode(this.rw_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.sw_1) | 0;
  return result;
};
protoOf(Blank).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Blank))
    return false;
  if (!equals(this.qw_1, other.qw_1))
    return false;
  if (!equals(this.rw_1, other.rw_1))
    return false;
  if (!equals(this.sw_1, other.sw_1))
    return false;
  return true;
};
function Shapes$blank$lambda($minY) {
  return function (pts) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(pts, 10));
    var _iterator__ex2g4s = pts.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = new Point(item.ow_1, item.pw_1 - $minY);
      destination.e(tmp$ret$2);
    }
    return destination;
  };
}
function blanks$of($part, $kerf, pieces, quantity) {
  var blank = Shapes_instance.tw($part.pi_1, $part.ii_1, $part.ji_1, pieces, $kerf);
  return $part.kv(VOID, blank.qw_1, blank.rw_1, quantity, VOID, VOID, VOID, VOID, VOID, pieces, blank.sw_1, $part.ii_1, $part.ji_1);
}
function Shapes() {
}
protoOf(Shapes).uw = function (shape, base) {
  return shape.equals(PartShape_ISOSCELES_TRIANGLE_getInstance()) ? base / 2 : 0.0;
};
protoOf(Shapes).vw = function (shape, base, height) {
  var p = this.uw(shape, base);
  // Inline function 'kotlin.math.hypot' call
  var tmp = hypot(p, height);
  // Inline function 'kotlin.math.hypot' call
  var x = base - p;
  var tmp$ret$1 = hypot(x, height);
  return listOf_0([base, tmp, tmp$ret$1]);
};
protoOf(Shapes).pv = function (shape, length, width, edges) {
  var tmp;
  switch (shape.j1_1) {
    case 0:
      tmp = edges.ev() * length + edges.fv() * width;
      break;
    case 3:
      tmp = edges.av_1 ? 3.141592653589793 * length : 0.0;
      break;
    case 1:
    case 2:
      var _destruct__k2r9zo = this.vw(shape, length, width);
      // Inline function 'kotlin.collections.component1' call

      var base = _destruct__k2r9zo.o(0);
      // Inline function 'kotlin.collections.component2' call

      var left = _destruct__k2r9zo.o(1);
      // Inline function 'kotlin.collections.component3' call

      var right = _destruct__k2r9zo.o(2);
      tmp = (edges.av_1 ? base : 0.0) + (edges.cv_1 ? left : 0.0) + (edges.dv_1 ? right : 0.0);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
protoOf(Shapes).qv = function (shape, edges) {
  var tmp;
  switch (shape.j1_1) {
    case 0:
      tmp = edges.gv();
      break;
    case 3:
      tmp = edges.av_1 ? 1 : 0;
      break;
    case 1:
    case 2:
      tmp = ((edges.av_1 ? 1 : 0) + (edges.cv_1 ? 1 : 0) | 0) + (edges.dv_1 ? 1 : 0) | 0;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
protoOf(Shapes).tw = function (shape, length, width, pieces, kerf) {
  if (!get_isTriangle(shape))
    return new Blank(length, width, emptyList());
  var b = length;
  var h = width;
  var p = this.uw(shape, b);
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
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$3 = new Point(item.ow_1 + nx, item.pw_1 + ny);
    destination.e(tmp$ret$3);
  }
  var down = destination;
  var all = plus(up, down);
  // Inline function 'kotlin.collections.minOf' call
  var iterator = all.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var minValue = iterator.i().pw_1;
  while (iterator.h()) {
    var v = iterator.i().pw_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a = minValue;
    minValue = Math.min(a, v);
  }
  var minY = minValue;
  var shift = Shapes$blank$lambda(minY);
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_0 = all.g();
  if (!iterator_0.h())
    throw NoSuchElementException_init_$Create$();
  var maxValue = iterator_0.i().ow_1;
  while (iterator_0.h()) {
    var v_0 = iterator_0.i().ow_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_0 = maxValue;
    maxValue = Math.max(a_0, v_0);
  }
  var tmp = maxValue;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_1 = all.g();
  if (!iterator_1.h())
    throw NoSuchElementException_init_$Create$();
  var maxValue_0 = iterator_1.i().pw_1;
  while (iterator_1.h()) {
    var v_1 = iterator_1.i().pw_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_1 = maxValue_0;
    maxValue_0 = Math.max(a_1, v_1);
  }
  var tmp$ret$12 = maxValue_0;
  return new Blank(tmp, tmp$ret$12 - minY, listOf_0([shift(up), shift(down)]));
};
protoOf(Shapes).sv = function (part, kerf, fits) {
  if (!get_isTriangle(part.pi_1))
    return listOf(part);
  var single = blanks$of(part, kerf, 1, part.ki_1);
  if (part.ki_1 < 2)
    return listOf(single);
  var pair = blanks$of(part, kerf, 2, part.ki_1 / 2 | 0);
  if (!fits(pair))
    return listOf(single);
  return (part.ki_1 % 2 | 0) === 0 ? listOf(pair) : listOf_0([pair, single.kv(VOID, VOID, VOID, 1)]);
};
protoOf(Shapes).ju = function (outlines, x, y, blankWidth, rotated) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(outlines, 10));
  var _iterator__ex2g4s = outlines.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(item, 10));
    var _iterator__ex2g4s_0 = item.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      var tmp$ret$5 = rotated ? new Point(x + blankWidth - item_0.pw_1, y + item_0.ow_1) : new Point(x + item_0.ow_1, y + item_0.pw_1);
      destination_0.e(tmp$ret$5);
    }
    destination.e(destination_0);
  }
  return destination;
};
protoOf(Shapes).ww = function (points) {
  var sum = 0.0;
  var inductionVariable = 0;
  var last = points.j() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var a = points.o(i);
      var b = points.o((i + 1 | 0) % points.j() | 0);
      sum = sum + (a.ow_1 * b.pw_1 - b.ow_1 * a.pw_1);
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
  switch (_this__u8e3s4.bk_1.j1_1) {
    case 0:
      tmp = _this__u8e3s4.yj_1 * _this__u8e3s4.zj_1;
      break;
    case 3:
      var tmp0 = _this__u8e3s4.yj_1;
      // Inline function 'kotlin.math.min' call

      var b = _this__u8e3s4.zj_1;
      var tmp_0 = 3.141592653589793 * Math.min(tmp0, b);
      var tmp0_0 = _this__u8e3s4.yj_1;
      // Inline function 'kotlin.math.min' call

      var b_0 = _this__u8e3s4.zj_1;
      tmp = tmp_0 * Math.min(tmp0_0, b_0) / 4;
      break;
    case 1:
    case 2:
      // Inline function 'kotlin.collections.sumOf' call

      var sum = 0;
      var _iterator__ex2g4s = _this__u8e3s4.dk_1.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        var tmp_1 = sum;
        sum = tmp_1 + Shapes_instance.ww(element);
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
function PartShape_CIRCLE_getInstance() {
  PartShape_initEntries();
  return PartShape_CIRCLE_instance;
}
var PlanStock_SHEET_instance;
var PlanStock_WOOD_instance;
var PlanStock_STEEL_instance;
var PlanStock_ROLL_instance;
function valueOf(value) {
  switch (value) {
    case 'SHEET':
      return PlanStock_SHEET_getInstance();
    case 'WOOD':
      return PlanStock_WOOD_getInstance();
    case 'STEEL':
      return PlanStock_STEEL_getInstance();
    case 'ROLL':
      return PlanStock_ROLL_getInstance();
    default:
      PlanStock_initEntries();
      THROW_IAE('No enum constant com.efebadin.cutplan.plans.PlanStock.' + value);
      break;
  }
}
var PlanStock_entriesInitialized;
function PlanStock_initEntries() {
  if (PlanStock_entriesInitialized)
    return Unit_instance;
  PlanStock_entriesInitialized = true;
  PlanStock_SHEET_instance = new PlanStock('SHEET', 0);
  PlanStock_WOOD_instance = new PlanStock('WOOD', 1);
  PlanStock_STEEL_instance = new PlanStock('STEEL', 2);
  PlanStock_ROLL_instance = new PlanStock('ROLL', 3);
}
function PlanStock(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var PlanKind_FURNITURE_instance;
var PlanKind_CERAMIC_instance;
var PlanKind_GARDEN_instance;
var PlanKind_METAL_instance;
var PlanKind_TEXTILE_instance;
var PlanKind_WORKSHOP_instance;
var PlanKind_HOME_instance;
function valueOf_0(value) {
  switch (value) {
    case 'FURNITURE':
      return PlanKind_FURNITURE_getInstance();
    case 'CERAMIC':
      return PlanKind_CERAMIC_getInstance();
    case 'GARDEN':
      return PlanKind_GARDEN_getInstance();
    case 'METAL':
      return PlanKind_METAL_getInstance();
    case 'TEXTILE':
      return PlanKind_TEXTILE_getInstance();
    case 'WORKSHOP':
      return PlanKind_WORKSHOP_getInstance();
    case 'HOME':
      return PlanKind_HOME_getInstance();
    default:
      PlanKind_initEntries();
      THROW_IAE('No enum constant com.efebadin.cutplan.plans.PlanKind.' + value);
      break;
  }
}
var PlanKind_entriesInitialized;
function PlanKind_initEntries() {
  if (PlanKind_entriesInitialized)
    return Unit_instance;
  PlanKind_entriesInitialized = true;
  PlanKind_FURNITURE_instance = new PlanKind('FURNITURE', 0);
  PlanKind_CERAMIC_instance = new PlanKind('CERAMIC', 1);
  PlanKind_GARDEN_instance = new PlanKind('GARDEN', 2);
  PlanKind_METAL_instance = new PlanKind('METAL', 3);
  PlanKind_TEXTILE_instance = new PlanKind('TEXTILE', 4);
  PlanKind_WORKSHOP_instance = new PlanKind('WORKSHOP', 5);
  PlanKind_HOME_instance = new PlanKind('HOME', 6);
}
function PlanKind(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var PlanStyle_MODERN_instance;
var PlanStyle_VINTAGE_instance;
var PlanStyle_FUTURE_instance;
function valueOf_1(value) {
  switch (value) {
    case 'MODERN':
      return PlanStyle_MODERN_getInstance();
    case 'VINTAGE':
      return PlanStyle_VINTAGE_getInstance();
    case 'FUTURE':
      return PlanStyle_FUTURE_getInstance();
    default:
      PlanStyle_initEntries();
      THROW_IAE('No enum constant com.efebadin.cutplan.plans.PlanStyle.' + value);
      break;
  }
}
var PlanStyle_entriesInitialized;
function PlanStyle_initEntries() {
  if (PlanStyle_entriesInitialized)
    return Unit_instance;
  PlanStyle_entriesInitialized = true;
  PlanStyle_MODERN_instance = new PlanStyle('MODERN', 0);
  PlanStyle_VINTAGE_instance = new PlanStyle('VINTAGE', 1);
  PlanStyle_FUTURE_instance = new PlanStyle('FUTURE', 2);
}
function PlanStyle(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var PlanBoard_BIRCH_instance;
var PlanBoard_PLY_instance;
var PlanBoard_MDF_instance;
var PlanBoard_CHIP_instance;
function values_2() {
  return [PlanBoard_BIRCH_getInstance(), PlanBoard_PLY_getInstance(), PlanBoard_MDF_getInstance(), PlanBoard_CHIP_getInstance()];
}
function get_entries_2() {
  if ($ENTRIES_2 == null)
    $ENTRIES_2 = enumEntries(values_2());
  return $ENTRIES_2;
}
var PlanBoard_entriesInitialized;
function PlanBoard_initEntries() {
  if (PlanBoard_entriesInitialized)
    return Unit_instance;
  PlanBoard_entriesInitialized = true;
  PlanBoard_BIRCH_instance = new PlanBoard('BIRCH', 0, 10000.0);
  PlanBoard_PLY_instance = new PlanBoard('PLY', 1, 5000.0);
  PlanBoard_MDF_instance = new PlanBoard('MDF', 2, 2200.0);
  PlanBoard_CHIP_instance = new PlanBoard('CHIP', 3, 1600.0);
}
var $ENTRIES_2;
function PlanBoard(name, ordinal, e) {
  Enum.call(this, name, ordinal);
  this.zw_1 = e;
}
function PlanInput(key, default_0, min, max) {
  this.jq_1 = key;
  this.kq_1 = default_0;
  this.lq_1 = min;
  this.mq_1 = max;
}
function PlanValues(numbers, board) {
  board = board === VOID ? PlanBoard_BIRCH_getInstance() : board;
  this.ax_1 = numbers;
  this.bx_1 = board;
}
function Point3(x, y, z) {
  this.hs_1 = x;
  this.is_1 = y;
  this.js_1 = z;
}
protoOf(Point3).ks = function (o) {
  return this.hs_1 * o.hs_1 + this.is_1 * o.is_1 + this.js_1 * o.js_1;
};
protoOf(Point3).cx = function (o) {
  var c = new Point3(this.is_1 * o.js_1 - this.js_1 * o.is_1, this.js_1 * o.hs_1 - this.hs_1 * o.js_1, this.hs_1 * o.is_1 - this.is_1 * o.hs_1);
  // Inline function 'kotlin.math.sqrt' call
  var x = c.ks(c);
  var l = Math.sqrt(x);
  return l < 1.0E-9 ? null : new Point3(c.hs_1 / l, c.is_1 / l, c.js_1 / l);
};
function PlanFace(corners, normal) {
  this.ds_1 = corners;
  this.es_1 = normal;
}
function PlanShape(plane, points, round) {
  round = round === VOID ? null : round;
  this.dx_1 = plane;
  this.ex_1 = points;
  this.fx_1 = round;
}
function invoke$put(plane, u, v, w) {
  switch (plane) {
    case 'xz':
      return new Point3(u, w, v);
    case 'yz':
      return new Point3(w, u, v);
    default:
      return new Point3(u, v, w);
  }
}
function PlanBox$faces$delegate$lambda(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.as_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.dx_1;
    var plane = tmp1_elvis_lhs == null ? 'xy' : tmp1_elvis_lhs;
    var tmp2_safe_receiver = this$0.as_1;
    var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.ex_1;
    var flat = tmp3_elvis_lhs == null ? listOf_0([to(this$0.tr_1, this$0.ur_1), to(this$0.tr_1 + this$0.wr_1, this$0.ur_1), to(this$0.tr_1 + this$0.wr_1, this$0.ur_1 + this$0.xr_1), to(this$0.tr_1, this$0.ur_1 + this$0.xr_1)]) : tmp3_elvis_lhs;
    var _destruct__k2r9zo;
    switch (plane) {
      case 'xz':
        _destruct__k2r9zo = to(this$0.ur_1, this$0.xr_1);
        break;
      case 'yz':
        _destruct__k2r9zo = to(this$0.tr_1, this$0.wr_1);
        break;
      default:
        _destruct__k2r9zo = to(this$0.vr_1, this$0.yr_1);
        break;
    }
    var from = _destruct__k2r9zo.va();
    var thick = _destruct__k2r9zo.wa();
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = flat.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = sum;
      sum = tmp + element.ta_1;
    }
    var mu = sum / flat.j();
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var _iterator__ex2g4s_0 = flat.g();
    while (_iterator__ex2g4s_0.h()) {
      var element_0 = _iterator__ex2g4s_0.i();
      var tmp_0 = sum_0;
      sum_0 = tmp_0 + element_0.ua_1;
    }
    var mv = sum_0 / flat.j();
    // Inline function 'kotlin.collections.map' call
    var this_0 = listOf_0([to(from, -1.0), to(from + thick, 1.0)]);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.g();
    while (_iterator__ex2g4s_1.h()) {
      var item = _iterator__ex2g4s_1.i();
      var w = item.va();
      var sign = item.wa();
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(flat, 10));
      var _iterator__ex2g4s_2 = flat.g();
      while (_iterator__ex2g4s_2.h()) {
        var item_0 = _iterator__ex2g4s_2.i();
        var tmp$ret$9 = invoke$put(plane, item_0.ta_1, item_0.ua_1, w);
        destination_0.e(tmp$ret$9);
      }
      var tmp$ret$6 = new PlanFace(destination_0, invoke$put(plane, 0.0, 0.0, sign));
      destination.e(tmp$ret$6);
    }
    var caps = destination;
    // Inline function 'kotlin.collections.map' call
    var this_1 = get_indices_0(flat);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var inductionVariable = this_1.td_1;
    var last = this_1.ud_1;
    if (inductionVariable <= last)
      do {
        var item_1 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = item_1;
        var _destruct__k2r9zo_0 = flat.o(i);
        var u0 = _destruct__k2r9zo_0.va();
        var v0 = _destruct__k2r9zo_0.wa();
        var _destruct__k2r9zo_1 = flat.o((i + 1 | 0) % flat.j() | 0);
        var u1 = _destruct__k2r9zo_1.va();
        var v1 = _destruct__k2r9zo_1.wa();
        // Inline function 'kotlin.math.sqrt' call
        var x = (u1 - u0) * (u1 - u0) + (v1 - v0) * (v1 - v0);
        var l = Math.sqrt(x);
        var out = (v1 - v0) * ((u0 + u1) / 2 - mu) - (u1 - u0) * ((v0 + v1) / 2 - mv) >= 0 ? 1.0 : -1.0;
        var tmp$ret$12 = new PlanFace(listOf_0([invoke$put(plane, u0, v0, from), invoke$put(plane, u1, v1, from), invoke$put(plane, u1, v1, from + thick), invoke$put(plane, u0, v0, from + thick)]), invoke$put(plane, out * (v1 - v0) / l, -out * (u1 - u0) / l, 0.0));
        destination_1.e(tmp$ret$12);
      }
       while (!(item_1 === last));
    return plus(caps, destination_1);
  };
}
function PlanBox$_get_faces_$ref_41xobs() {
  return function (p0) {
    return p0.cs();
  };
}
function PlanBox(part, x, y, z, dx, dy, dz, free, shape) {
  free = free === VOID ? false : free;
  shape = shape === VOID ? null : shape;
  this.sr_1 = part;
  this.tr_1 = x;
  this.ur_1 = y;
  this.vr_1 = z;
  this.wr_1 = dx;
  this.xr_1 = dy;
  this.yr_1 = dz;
  this.zr_1 = free;
  this.as_1 = shape;
  var tmp = this;
  tmp.bs_1 = lazy_0(PlanBox$faces$delegate$lambda(this));
}
protoOf(PlanBox).cs = function () {
  var tmp0 = this.bs_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('faces', 1, tmp, PlanBox$_get_faces_$ref_41xobs(), null);
  return tmp0.b1();
};
function edges(_this__u8e3s4) {
  // Inline function 'kotlin.let' call
  var c = first(_this__u8e3s4.cs()).ds_1;
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_indices_0(c);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.td_1;
  var last = this_0.ud_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var i = item;
      var q = c.o((i + 1 | 0) % c.j() | 0);
      var tmp$ret$4 = new Point3(q.hs_1 - c.o(i).hs_1, q.is_1 - c.o(i).is_1, q.js_1 - c.o(i).js_1);
      destination.e(tmp$ret$4);
    }
     while (!(item === last));
  return plus_0(destination, first(_this__u8e3s4.cs()).es_1);
}
function PlanPart(key, length, width, thickness, quantity, shape) {
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  this.er_1 = key;
  this.fr_1 = length;
  this.gr_1 = width;
  this.hr_1 = thickness;
  this.ir_1 = quantity;
  this.jr_1 = shape;
}
protoOf(PlanPart).gx = function (key, length, width, thickness, quantity, shape) {
  return new PlanPart(key, length, width, thickness, quantity, shape);
};
protoOf(PlanPart).hx = function (key, length, width, thickness, quantity, shape, $super) {
  key = key === VOID ? this.er_1 : key;
  length = length === VOID ? this.fr_1 : length;
  width = width === VOID ? this.gr_1 : width;
  thickness = thickness === VOID ? this.hr_1 : thickness;
  quantity = quantity === VOID ? this.ir_1 : quantity;
  shape = shape === VOID ? this.jr_1 : shape;
  return $super === VOID ? this.gx(key, length, width, thickness, quantity, shape) : $super.gx.call(this, key, length, width, thickness, quantity, shape);
};
protoOf(PlanPart).toString = function () {
  return 'PlanPart(key=' + this.er_1 + ', length=' + this.fr_1 + ', width=' + this.gr_1 + ', thickness=' + this.hr_1 + ', quantity=' + this.ir_1 + ', shape=' + this.jr_1.toString() + ')';
};
protoOf(PlanPart).hashCode = function () {
  var result = getStringHashCode(this.er_1);
  result = imul_0(result, 31) + getNumberHashCode(this.fr_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.gr_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.hr_1) | 0;
  result = imul_0(result, 31) + this.ir_1 | 0;
  result = imul_0(result, 31) + this.jr_1.hashCode() | 0;
  return result;
};
protoOf(PlanPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PlanPart))
    return false;
  if (!(this.er_1 === other.er_1))
    return false;
  if (!equals(this.fr_1, other.fr_1))
    return false;
  if (!equals(this.gr_1, other.gr_1))
    return false;
  if (!equals(this.hr_1, other.hr_1))
    return false;
  if (!(this.ir_1 === other.ir_1))
    return false;
  if (!this.jr_1.equals(other.jr_1))
    return false;
  return true;
};
function RollPiece(key, x, y, length, width) {
  this.nr_1 = key;
  this.or_1 = x;
  this.pr_1 = y;
  this.qr_1 = length;
  this.rr_1 = width;
}
function RollLayout(width, length, pieces) {
  this.kr_1 = width;
  this.lr_1 = length;
  this.mr_1 = pieces;
}
function PlanModel(sizeX, sizeY, sizeZ, boxes, parts, cells, clear, limit, cols, raised, vars, slots, roll, tall, ready) {
  cols = cols === VOID ? 1 : cols;
  raised = raised === VOID ? false : raised;
  vars = vars === VOID ? emptyMap() : vars;
  slots = slots === VOID ? null : slots;
  roll = roll === VOID ? null : roll;
  tall = tall === VOID ? sizeZ : tall;
  ready = ready === VOID ? emptySet() : ready;
  this.oq_1 = sizeX;
  this.pq_1 = sizeY;
  this.qq_1 = sizeZ;
  this.rq_1 = boxes;
  this.sq_1 = parts;
  this.tq_1 = cells;
  this.uq_1 = clear;
  this.vq_1 = limit;
  this.wq_1 = cols;
  this.xq_1 = raised;
  this.yq_1 = vars;
  this.zq_1 = slots;
  this.ar_1 = roll;
  this.br_1 = tall;
  this.cr_1 = ready;
}
protoOf(PlanModel).dr = function () {
  var tmp;
  var tmp0 = this.tq_1;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp_0;
    if (isInterface(tmp0, Collection)) {
      tmp_0 = tmp0.n();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!(element > 0)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  if (tmp$ret$0) {
    var tmp0_0 = this.sq_1;
    var tmp$ret$2;
    $l$block_2: {
      // Inline function 'kotlin.collections.all' call
      var tmp_1;
      if (isInterface(tmp0_0, Collection)) {
        tmp_1 = tmp0_0.n();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$2 = true;
        break $l$block_2;
      }
      var _iterator__ex2g4s_0 = tmp0_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (!(element_0.fr_1 > 0 && element_0.gr_1 > 0 && element_0.hr_1 >= 0)) {
          tmp$ret$2 = false;
          break $l$block_2;
        }
      }
      tmp$ret$2 = true;
    }
    tmp = tmp$ret$2;
  } else {
    tmp = false;
  }
  return tmp;
};
function PlanDesign(id, kind, style, stock, inputs, builder) {
  this.dq_1 = id;
  this.eq_1 = kind;
  this.fq_1 = style;
  this.gq_1 = stock;
  this.hq_1 = inputs;
  this.iq_1 = builder;
}
protoOf(PlanDesign).nq = function (values) {
  return this.iq_1(values);
};
function PlanMaker() {
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.ix_1 = ArrayList_init_$Create$();
  this.jx_1 = LinkedHashMap_init_$Create$();
}
protoOf(PlanMaker).kx = function (part, x, y, z, dx, dy, dz, grain) {
  var tmp0 = this.ix_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new PlanBox(part, numberToDouble(x), numberToDouble(y), numberToDouble(z), numberToDouble(dx), numberToDouble(dy), numberToDouble(dz));
  tmp0.e(element);
  var _destruct__k2r9zo = grain === _Char___init__impl__6a9atx(120) ? to(dx, listOf_0([dy, dz])) : grain === _Char___init__impl__6a9atx(121) ? to(dy, listOf_0([dx, dz])) : to(dz, listOf_0([dx, dy]));
  var length = _destruct__k2r9zo.va();
  var others = _destruct__k2r9zo.wa();
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(others, 10));
  var _iterator__ex2g4s = others.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$3 = numberToDouble(item);
    destination.e(tmp$ret$3);
  }
  var _destruct__k2r9zo_0 = sorted(destination);
  // Inline function 'kotlin.collections.component1' call
  var t = _destruct__k2r9zo_0.o(0);
  // Inline function 'kotlin.collections.component2' call
  var w = _destruct__k2r9zo_0.o(1);
  var key = new PlanPart(part, numberToDouble(length), w, t, 0);
  var tmp0_0 = this.jx_1;
  var tmp1_elvis_lhs = this.jx_1.e1(key);
  // Inline function 'kotlin.collections.set' call
  var value = (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) + 1 | 0;
  tmp0_0.b3(key, value);
};
protoOf(PlanMaker).lx = function (part, x, y, z, dx, dy, dz) {
  var tmp0 = this.ix_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new PlanBox(part, numberToDouble(x), numberToDouble(y), numberToDouble(z), numberToDouble(dx), numberToDouble(dy), numberToDouble(dz), true);
  tmp0.e(element);
};
protoOf(PlanMaker).mx = function (part, shape, from, thick, free) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = shape.ex_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = item.ta_1;
    destination.e(tmp$ret$2);
  }
  var u = destination;
  // Inline function 'kotlin.collections.map' call
  var this_1 = shape.ex_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_0 = this_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    var tmp$ret$5 = item_0.ua_1;
    destination_0.e(tmp$ret$5);
  }
  var v = destination_0;
  var _destruct__k2r9zo = listOf_0([min(u), min(v), max(u) - min(u), max(v) - min(v)]);
  // Inline function 'kotlin.collections.component1' call
  var u0 = _destruct__k2r9zo.o(0);
  // Inline function 'kotlin.collections.component2' call
  var v0 = _destruct__k2r9zo.o(1);
  // Inline function 'kotlin.collections.component3' call
  var du = _destruct__k2r9zo.o(2);
  // Inline function 'kotlin.collections.component4' call
  var dv = _destruct__k2r9zo.o(3);
  var tmp0 = this.ix_1;
  var tmp0_subject = shape.dx_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = tmp0_subject === 'xz' ? new PlanBox(part, u0, from, v0, du, thick, dv, free, shape) : tmp0_subject === 'yz' ? new PlanBox(part, from, u0, v0, thick, du, dv, free, shape) : new PlanBox(part, u0, v0, from, du, dv, thick, free, shape);
  tmp0.e(element);
};
protoOf(PlanMaker).nx = function (part, length, width, thickness, count, shape) {
  var key = new PlanPart(part, length, width, thickness, 0, shape);
  var tmp0 = this.jx_1;
  var tmp0_elvis_lhs = this.jx_1.e1(key);
  // Inline function 'kotlin.collections.set' call
  var value = (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) + count | 0;
  tmp0.b3(key, value);
};
protoOf(PlanMaker).ox = function (part, length, width, thickness, count, shape, $super) {
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  var tmp;
  if ($super === VOID) {
    this.nx(part, length, width, thickness, count, shape);
    tmp = Unit_instance;
  } else {
    tmp = $super.nx.call(this, part, length, width, thickness, count, shape);
  }
  return tmp;
};
protoOf(PlanMaker).px = function () {
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.jx_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(this_0.j());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = this_0.h1().g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    // Inline function 'kotlin.collections.component1' call
    var part = item.a1();
    // Inline function 'kotlin.collections.component2' call
    var count = item.b1();
    var tmp$ret$3 = part.hx(VOID, VOID, VOID, VOID, count);
    destination.e(tmp$ret$3);
  }
  return destination;
};
function gaps($this, a, b) {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = take(a.cs(), 2);
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var list = element.ds_1;
    addAll(destination, list);
  }
  var pa = destination;
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0_0 = take(b.cs(), 2);
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = tmp0_0.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    var list_0 = element_0.ds_1;
    addAll(destination_0, list_0);
  }
  var pb = destination_0;
  // Inline function 'kotlin.collections.map' call
  var this_0 = plus(a.cs(), b.cs());
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s_1 = this_0.g();
  while (_iterator__ex2g4s_1.h()) {
    var item = _iterator__ex2g4s_1.i();
    var tmp$ret$8 = item.es_1;
    destination_1.e(tmp$ret$8);
  }
  var ways = destination_1;
  if (!(a.as_1 == null) && !(b.as_1 == null) && !(a.as_1.dx_1 === b.as_1.dx_1)) {
    var tmp = ways;
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0_1 = edges(a);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_2 = tmp0_1.g();
    while (_iterator__ex2g4s_2.h()) {
      var element_1 = _iterator__ex2g4s_2.i();
      // Inline function 'kotlin.collections.mapNotNull' call
      var tmp0_2 = edges(b);
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination_3 = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_3 = tmp0_2.g();
      while (_iterator__ex2g4s_3.h()) {
        var element_2 = _iterator__ex2g4s_3.i();
        var tmp0_safe_receiver = element_1.cx(element_2);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination_3.e(tmp0_safe_receiver);
        }
      }
      var list_1 = destination_3;
      addAll(destination_2, list_1);
    }
    ways = plus(tmp, destination_2);
  }
  // Inline function 'kotlin.collections.map' call
  var this_1 = ways;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_4 = this_1.g();
  while (_iterator__ex2g4s_4.h()) {
    var item_0 = _iterator__ex2g4s_4.i();
    // Inline function 'kotlin.collections.minOf' call
    var iterator = pb.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var p0 = iterator.i();
    var minValue = item_0.ks(p0);
    while (iterator.h()) {
      var p0_0 = iterator.i();
      var v = item_0.ks(p0_0);
      // Inline function 'kotlin.comparisons.minOf' call
      var a_0 = minValue;
      minValue = Math.min(a_0, v);
    }
    var tmp_0 = minValue;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = pa.g();
    if (!iterator_0.h())
      throw NoSuchElementException_init_$Create$();
    var p0_1 = iterator_0.i();
    var maxValue = item_0.ks(p0_1);
    while (iterator_0.h()) {
      var p0_2 = iterator_0.i();
      var v_0 = item_0.ks(p0_2);
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_1 = maxValue;
      maxValue = Math.max(a_1, v_0);
    }
    var tmp_1 = tmp_0 - maxValue;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_1 = pa.g();
    if (!iterator_1.h())
      throw NoSuchElementException_init_$Create$();
    var p0_3 = iterator_1.i();
    var minValue_0 = item_0.ks(p0_3);
    while (iterator_1.h()) {
      var p0_4 = iterator_1.i();
      var v_1 = item_0.ks(p0_4);
      // Inline function 'kotlin.comparisons.minOf' call
      var a_2 = minValue_0;
      minValue_0 = Math.min(a_2, v_1);
    }
    var tmp_2 = minValue_0;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_2 = pb.g();
    if (!iterator_2.h())
      throw NoSuchElementException_init_$Create$();
    var p0_5 = iterator_2.i();
    var maxValue_0 = item_0.ks(p0_5);
    while (iterator_2.h()) {
      var p0_6 = iterator_2.i();
      var v_2 = item_0.ks(p0_6);
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_3 = maxValue_0;
      maxValue_0 = Math.max(a_3, v_2);
    }
    var tmp$ret$34 = maxValue_0;
    var tmp$ret$21 = new Triple(item_0, tmp_1, tmp_2 - tmp$ret$34);
    destination_4.e(tmp$ret$21);
  }
  return destination_4;
}
function order$behind(e, a, b) {
  if (a.as_1 == null && b.as_1 == null)
    return a.tr_1 + a.wr_1 <= b.tr_1 + e || a.ur_1 >= b.ur_1 + b.xr_1 - e || a.vr_1 + a.yr_1 <= b.vr_1 + e;
  var tmp0 = gaps(PlanMath_getInstance(), a, b);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var n = element.va();
      var ab = element.wa();
      var ba = element.cf();
      var v = n.ks(PlanMath_getInstance().gs_1);
      var tmp_0;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(v) > e) {
        tmp_0 = (v > 0 ? ab : ba) >= -0.2;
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
function PlanMath() {
  PlanMath_instance = this;
  this.fs_1 = 600;
  var tmp = this;
  // Inline function 'kotlin.math.sin' call
  var x = 3.141592653589793 / 6;
  var tmp_0 = Math.sin(x);
  // Inline function 'kotlin.math.cos' call
  var x_0 = 3.141592653589793 / 9;
  var tmp_1 = tmp_0 * Math.cos(x_0);
  // Inline function 'kotlin.math.cos' call
  var x_1 = 3.141592653589793 / 6;
  var tmp_2 = -Math.cos(x_1);
  // Inline function 'kotlin.math.cos' call
  var x_2 = 3.141592653589793 / 9;
  var tmp_3 = tmp_2 * Math.cos(x_2);
  // Inline function 'kotlin.math.sin' call
  var x_3 = 3.141592653589793 / 9;
  var tmp$ret$4 = Math.sin(x_3);
  tmp.gs_1 = new Point3(tmp_1, tmp_3, tmp$ret$4);
}
protoOf(PlanMath).qx = function (board, t, depth, q) {
  // Inline function 'kotlin.math.cbrt' call
  var x = 384 * board.zw_1 * depth * t * t * t / 12 / (5 * q * 600);
  return Math.cbrt(x);
};
protoOf(PlanMath).rx = function (v) {
  // Inline function 'kotlin.math.floor' call
  var x = v + 0.5;
  return Math.floor(x);
};
protoOf(PlanMath).ls = function (boxes) {
  var n = boxes.j();
  var e = 1.0E-6;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(n);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.mutableListOf' call
      var tmp$ret$4 = ArrayList_init_$Create$();
      list.e(tmp$ret$4);
    }
     while (inductionVariable < n);
  var next = list;
  var degree = new Int32Array(n);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 < n)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var inductionVariable_1 = i + 1 | 0;
      if (inductionVariable_1 < n)
        $l$loop: do {
          var j = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var ij = order$behind(e, boxes.o(i), boxes.o(j));
          var ji = order$behind(e, boxes.o(j), boxes.o(i));
          if (ij === ji)
            continue $l$loop;
          if (ij) {
            // Inline function 'kotlin.collections.plusAssign' call
            next.o(i).e(j);
            degree[j] = degree[j] + 1 | 0;
          } else {
            // Inline function 'kotlin.collections.plusAssign' call
            next.o(j).e(i);
            degree[i] = degree[i] + 1 | 0;
          }
        }
         while (inductionVariable_1 < n);
    }
     while (inductionVariable_0 < n);
  var out = ArrayList_init_$Create$_0(n);
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = until(0, n);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable_2 = tmp0.td_1;
  var last = tmp0.ud_1;
  if (inductionVariable_2 <= last)
    do {
      var element = inductionVariable_2;
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      if (degree[element] === 0) {
        destination.e(element);
      }
    }
     while (!(element === last));
  var ready = ArrayDeque_init_$Create$_0(destination);
  var seen = booleanArray(n);
  $l$loop_0: while (out.j() < n) {
    var tmp0_elvis_lhs = ready.fa();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp$ret$11;
      $l$block: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var inductionVariable_3 = 0;
        var last_0 = seen.length - 1 | 0;
        if (inductionVariable_3 <= last_0)
          do {
            var index_0 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            if (!seen[index_0]) {
              tmp$ret$11 = index_0;
              break $l$block;
            }
          }
           while (inductionVariable_3 <= last_0);
        tmp$ret$11 = -1;
      }
      tmp = tmp$ret$11;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var i_0 = tmp;
    if (seen[i_0])
      continue $l$loop_0;
    seen[i_0] = true;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = boxes.o(i_0);
    out.e(element_0);
    var _iterator__ex2g4s = next.o(i_0).g();
    while (_iterator__ex2g4s.h()) {
      var j_0 = _iterator__ex2g4s.i();
      degree[j_0] = degree[j_0] - 1 | 0;
      if (degree[j_0] === 0) {
        // Inline function 'kotlin.collections.plusAssign' call
        ready.e(j_0);
      }
    }
  }
  return out;
};
var PlanMath_instance;
function PlanMath_getInstance() {
  if (PlanMath_instance == null)
    new PlanMath();
  return PlanMath_instance;
}
function PlanStock_SHEET_getInstance() {
  PlanStock_initEntries();
  return PlanStock_SHEET_instance;
}
function PlanStock_WOOD_getInstance() {
  PlanStock_initEntries();
  return PlanStock_WOOD_instance;
}
function PlanStock_STEEL_getInstance() {
  PlanStock_initEntries();
  return PlanStock_STEEL_instance;
}
function PlanStock_ROLL_getInstance() {
  PlanStock_initEntries();
  return PlanStock_ROLL_instance;
}
function PlanKind_FURNITURE_getInstance() {
  PlanKind_initEntries();
  return PlanKind_FURNITURE_instance;
}
function PlanKind_CERAMIC_getInstance() {
  PlanKind_initEntries();
  return PlanKind_CERAMIC_instance;
}
function PlanKind_GARDEN_getInstance() {
  PlanKind_initEntries();
  return PlanKind_GARDEN_instance;
}
function PlanKind_METAL_getInstance() {
  PlanKind_initEntries();
  return PlanKind_METAL_instance;
}
function PlanKind_TEXTILE_getInstance() {
  PlanKind_initEntries();
  return PlanKind_TEXTILE_instance;
}
function PlanKind_WORKSHOP_getInstance() {
  PlanKind_initEntries();
  return PlanKind_WORKSHOP_instance;
}
function PlanKind_HOME_getInstance() {
  PlanKind_initEntries();
  return PlanKind_HOME_instance;
}
function PlanStyle_MODERN_getInstance() {
  PlanStyle_initEntries();
  return PlanStyle_MODERN_instance;
}
function PlanStyle_VINTAGE_getInstance() {
  PlanStyle_initEntries();
  return PlanStyle_VINTAGE_instance;
}
function PlanStyle_FUTURE_getInstance() {
  PlanStyle_initEntries();
  return PlanStyle_FUTURE_instance;
}
function PlanBoard_BIRCH_getInstance() {
  PlanBoard_initEntries();
  return PlanBoard_BIRCH_instance;
}
function PlanBoard_PLY_getInstance() {
  PlanBoard_initEntries();
  return PlanBoard_PLY_instance;
}
function PlanBoard_MDF_getInstance() {
  PlanBoard_initEntries();
  return PlanBoard_MDF_instance;
}
function PlanBoard_CHIP_getInstance() {
  PlanBoard_initEntries();
  return PlanBoard_CHIP_instance;
}
function Formula$Companion$SIGNS$lambda(a, b) {
  return a >= b - 1.0E-9;
}
function Formula$Companion$SIGNS$lambda_0(a, b) {
  return a <= b + 1.0E-9;
}
function Formula$Companion$SIGNS$lambda_1(a, b) {
  return !(a === b);
}
function Formula$Companion$SIGNS$lambda_2(a, b) {
  return a === b;
}
function Formula$Companion$SIGNS$lambda_3(a, b) {
  return a > b;
}
function Formula$Companion$SIGNS$lambda_4(a, b) {
  return a < b;
}
function skip($this) {
  while ($this.tx_1 < $this.sx_1.length && charCodeAt($this.sx_1, $this.tx_1) === _Char___init__impl__6a9atx(32)) {
    $this.tx_1 = $this.tx_1 + 1 | 0;
  }
}
function take_0($this, s) {
  skip($this);
  if (!startsWith($this.sx_1, s, $this.tx_1))
    return false;
  $this.tx_1 = $this.tx_1 + s.length | 0;
  return true;
}
function either($this) {
  var a = both($this);
  while (take_0($this, '|')) {
    var l = a;
    var r = both($this);
    a = Formula$either$lambda(l, r);
  }
  return a;
}
function both($this) {
  var a = compare_1($this);
  while (take_0($this, '&')) {
    var l = a;
    var r = compare_1($this);
    a = Formula$both$lambda(l, r);
  }
  return a;
}
function compare_1($this) {
  var l = sum_0($this);
  var _iterator__ex2g4s = Companion_getInstance_15().vx_1.g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var sign = _destruct__k2r9zo.va();
    var test = _destruct__k2r9zo.wa();
    if (take_0($this, sign)) {
      var r = sum_0($this);
      return Formula$compare$lambda(test, l, r);
    }
  }
  return l;
}
function sum_0($this) {
  var a = product($this);
  while (true) {
    var l = a;
    var tmp;
    if (take_0($this, '+')) {
      var r = product($this);
      tmp = Formula$sum$lambda(l, r);
    } else if (take_0($this, '-')) {
      var r_0 = product($this);
      tmp = Formula$sum$lambda_0(l, r_0);
    } else {
      return l;
    }
    a = tmp;
  }
}
function product($this) {
  var a = single_3($this);
  while (true) {
    var l = a;
    var tmp;
    if (take_0($this, '*')) {
      var r = single_3($this);
      tmp = Formula$product$lambda(l, r);
    } else if (take_0($this, '/')) {
      var r_0 = single_3($this);
      tmp = Formula$product$lambda_0(l, r_0);
    } else {
      return l;
    }
    a = tmp;
  }
}
function single_3($this) {
  if (take_0($this, '-')) {
    var a = single_3($this);
    return Formula$single$lambda(a);
  }
  if (take_0($this, '(')) {
    var a_0 = either($this);
    // Inline function 'kotlin.require' call
    if (!take_0($this, ')')) {
      var message = 'parantez kapanmad\u0131: ' + $this.sx_1;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return a_0;
  }
  skip($this);
  var from = $this.tx_1;
  while ($this.tx_1 < $this.sx_1.length && (isLetterOrDigit(charCodeAt($this.sx_1, $this.tx_1)) || charCodeAt($this.sx_1, $this.tx_1) === _Char___init__impl__6a9atx(46) || charCodeAt($this.sx_1, $this.tx_1) === _Char___init__impl__6a9atx(95))) {
    $this.tx_1 = $this.tx_1 + 1 | 0;
  }
  var word = substring($this.sx_1, from, $this.tx_1);
  // Inline function 'kotlin.text.isNotEmpty' call
  // Inline function 'kotlin.require' call
  if (!(charSequenceLength(word) > 0)) {
    var message_0 = 'form\xFCl eksik: ' + $this.sx_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  var tmp0_safe_receiver = toDoubleOrNull(word);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return Formula$single$lambda_0(tmp0_safe_receiver);
  }
  if (!take_0($this, '(')) {
    return Formula$single$lambda_1(word);
  }
  var args = mutableListOf([either($this)]);
  while (take_0($this, ',')) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element = either($this);
    args.e(element);
  }
  // Inline function 'kotlin.require' call
  if (!take_0($this, ')')) {
    var message_1 = 'parantez kapanmad\u0131: ' + $this.sx_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
  }
  return call($this, word, args);
}
function call($this, name, a) {
  var tmp;
  switch (name) {
    case 'min':
      tmp = Formula$call$lambda(a);
      break;
    case 'max':
      tmp = Formula$call$lambda_0(a);
      break;
    case 'floor':
      tmp = Formula$call$lambda_1(a);
      break;
    case 'ceil':
      tmp = Formula$call$lambda_2(a);
      break;
    case 'round':
      tmp = Formula$call$lambda_3(a);
      break;
    case 'mod':
      tmp = Formula$call$lambda_4(a);
      break;
    case 'sqrt':
      tmp = Formula$call$lambda_5(a);
      break;
    case 'sin':
      tmp = Formula$call$lambda_6(a);
      break;
    case 'cos':
      tmp = Formula$call$lambda_7(a);
      break;
    case 'tan':
      tmp = Formula$call$lambda_8(a);
      break;
    case 'atan':
      tmp = Formula$call$lambda_9(a);
      break;
    case 'if':
      tmp = Formula$call$lambda_10(a);
      break;
    case 'span':
      tmp = Formula$call$lambda_11(a);
      break;
    default:
      // Inline function 'kotlin.error' call

      var message = 'bilinmeyen i\u015Flev: ' + name;
      throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  return tmp;
}
function Companion_15() {
  Companion_instance_15 = this;
  var tmp = this;
  var tmp_0 = to('>=', Formula$Companion$SIGNS$lambda);
  var tmp_1 = to('<=', Formula$Companion$SIGNS$lambda_0);
  var tmp_2 = to('!=', Formula$Companion$SIGNS$lambda_1);
  var tmp_3 = to('==', Formula$Companion$SIGNS$lambda_2);
  var tmp_4 = to('>', Formula$Companion$SIGNS$lambda_3);
  tmp.vx_1 = listOf_0([tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, to('<', Formula$Companion$SIGNS$lambda_4)]);
}
var Companion_instance_15;
function Companion_getInstance_15() {
  if (Companion_instance_15 == null)
    new Companion_15();
  return Companion_instance_15;
}
function Formula$either$lambda($l, $r) {
  return function (it) {
    return !($l(it) === 0.0) || !($r(it) === 0.0) ? 1.0 : 0.0;
  };
}
function Formula$both$lambda($l, $r) {
  return function (it) {
    return !($l(it) === 0.0) && !($r(it) === 0.0) ? 1.0 : 0.0;
  };
}
function Formula$compare$lambda($test, $l, $r) {
  return function (it) {
    return $test($l(it), $r(it)) ? 1.0 : 0.0;
  };
}
function Formula$sum$lambda($l, $r) {
  return function (it) {
    return $l(it) + $r(it);
  };
}
function Formula$sum$lambda_0($l, $r) {
  return function (it) {
    return $l(it) - $r(it);
  };
}
function Formula$product$lambda($l, $r) {
  return function (it) {
    return $l(it) * $r(it);
  };
}
function Formula$product$lambda_0($l, $r) {
  return function (it) {
    return $l(it) / $r(it);
  };
}
function Formula$single$lambda($a) {
  return function (it) {
    return -$a(it);
  };
}
function Formula$single$lambda_0($n) {
  return function (it) {
    return $n;
  };
}
function Formula$single$lambda_1($word) {
  return function (it) {
    return it.yx($word);
  };
}
function Formula$call$lambda($a) {
  return function (s) {
    // Inline function 'kotlin.collections.minOf' call
    var iterator = $a.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator.i()(s);
    while (iterator.h()) {
      var v = iterator.i()(s);
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    return minValue;
  };
}
function Formula$call$lambda_0($a) {
  return function (s) {
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = $a.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator.i()(s);
    while (iterator.h()) {
      var v = iterator.i()(s);
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    return maxValue;
  };
}
function Formula$call$lambda_1($a) {
  return function (s) {
    // Inline function 'kotlin.math.floor' call
    var x = $a.o(0)(s) + 1.0E-9;
    return Math.floor(x);
  };
}
function Formula$call$lambda_2($a) {
  return function (s) {
    // Inline function 'kotlin.math.ceil' call
    var x = $a.o(0)(s) - 1.0E-9;
    return Math.ceil(x);
  };
}
function Formula$call$lambda_3($a) {
  return function (s) {
    return PlanMath_getInstance().rx($a.o(0)(s));
  };
}
function Formula$call$lambda_4($a) {
  return function (s) {
    var tmp = $a.o(0)(s);
    var tmp_0 = $a.o(1)(s);
    // Inline function 'kotlin.math.floor' call
    var x = $a.o(0)(s) / $a.o(1)(s) + 1.0E-9;
    return tmp - tmp_0 * Math.floor(x);
  };
}
function Formula$call$lambda_5($a) {
  return function (s) {
    // Inline function 'kotlin.math.sqrt' call
    var x = $a.o(0)(s);
    return Math.sqrt(x);
  };
}
function Formula$call$lambda_6($a) {
  return function (s) {
    // Inline function 'kotlin.math.sin' call
    var x = $a.o(0)(s) * 3.141592653589793 / 180;
    return Math.sin(x);
  };
}
function Formula$call$lambda_7($a) {
  return function (s) {
    // Inline function 'kotlin.math.cos' call
    var x = $a.o(0)(s) * 3.141592653589793 / 180;
    return Math.cos(x);
  };
}
function Formula$call$lambda_8($a) {
  return function (s) {
    // Inline function 'kotlin.math.tan' call
    var x = $a.o(0)(s) * 3.141592653589793 / 180;
    return Math.tan(x);
  };
}
function Formula$call$lambda_9($a) {
  return function (s) {
    var tmp0 = $a.o(0)(s);
    // Inline function 'kotlin.math.atan2' call
    var x = $a.o(1)(s);
    return Math.atan2(tmp0, x) * 180 / 3.141592653589793;
  };
}
function Formula$call$lambda_10($a) {
  return function (s) {
    return !($a.o(0)(s) === 0.0) ? $a.o(1)(s) : $a.o(2)(s);
  };
}
function Formula$call$lambda_11($a) {
  return function (s) {
    var tmp = PlanMath_getInstance();
    var tmp0_safe_receiver = getOrNull_0($a, 2);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver(s);
    // Inline function 'kotlin.math.floor' call
    var x = tmp.qx(s.wx_1, tmp1_elvis_lhs == null ? s.yx('t') : tmp1_elvis_lhs, $a.o(0)(s), $a.o(1)(s));
    return Math.floor(x);
  };
}
function Formula(text) {
  Companion_getInstance_15();
  this.sx_1 = text;
  this.tx_1 = 0;
  this.ux_1 = either(this);
  skip(this);
  // Inline function 'kotlin.require' call
  if (!(this.tx_1 === this.sx_1.length)) {
    var message = 'form\xFCl anla\u015F\u0131lmad\u0131: ' + this.sx_1 + ' (' + (this.tx_1 + 1 | 0) + '. karakter)';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(Formula).zx = function (scope) {
  return this.ux_1(scope);
};
function PlanScope(board, values) {
  this.wx_1 = board;
  this.xx_1 = values;
}
protoOf(PlanScope).yx = function (name) {
  var tmp0_elvis_lhs = this.xx_1.e1(name);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.error' call
    var message = 'tan\u0131ms\u0131z ad: ' + name;
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(PlanScope).ay = function (name, value) {
  // Inline function 'kotlin.collections.set' call
  this.xx_1.b3(name, value);
};
protoOf(PlanScope).by = function (name) {
  this.xx_1.c3(name);
};
function Loop(name, from, to) {
  this.cy_1 = name;
  this.dy_1 = from;
  this.ey_1 = to;
}
function BoxLine(part, grain, at, size, loops, only) {
  this.fy_1 = part;
  this.gy_1 = grain;
  this.hy_1 = at;
  this.iy_1 = size;
  this.jy_1 = loops;
  this.ky_1 = only;
}
function ShapeLine(part, plane, round, points, from, thick, cut, form, loops, only) {
  this.ly_1 = part;
  this.my_1 = plane;
  this.ny_1 = round;
  this.oy_1 = points;
  this.py_1 = from;
  this.qy_1 = thick;
  this.ry_1 = cut;
  this.sy_1 = form;
  this.ty_1 = loops;
  this.uy_1 = only;
}
function words($this, s) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = split_0(s, charArrayOf([_Char___init__impl__6a9atx(32)]));
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      destination.e(element);
    }
  }
  return destination;
}
function named($this, s) {
  // Inline function 'kotlin.text.trim' call
  var this_0 = substringBefore_0(s, _Char___init__impl__6a9atx(61));
  var tmp = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
  // Inline function 'kotlin.text.trim' call
  var this_1 = substringAfter(s, _Char___init__impl__6a9atx(61));
  var tmp$ret$1 = toString_1(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
  return to(tmp, new Formula(tmp$ret$1));
}
function loop($this, s) {
  // Inline function 'kotlin.text.trim' call
  var this_0 = substringBefore_0(s, _Char___init__impl__6a9atx(61));
  var name = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
  var _destruct__k2r9zo = split(substringAfter(s, _Char___init__impl__6a9atx(61)), ['..']);
  // Inline function 'kotlin.collections.component1' call
  var a = _destruct__k2r9zo.o(0);
  // Inline function 'kotlin.collections.component2' call
  var b = _destruct__k2r9zo.o(1);
  // Inline function 'kotlin.text.trim' call
  var tmp$ret$3 = toString_1(trim(isCharSequence(a) ? a : THROW_CCE()));
  var tmp = new Formula(tmp$ret$3);
  // Inline function 'kotlin.text.trim' call
  var tmp$ret$4 = toString_1(trim(isCharSequence(b) ? b : THROW_CCE()));
  return new Loop(name, tmp, new Formula(tmp$ret$4));
}
function boxLine($this, s, free) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = split(s, [' | ']);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    // Inline function 'kotlin.text.trim' call
    var tmp$ret$2 = toString_1(trim(isCharSequence(item) ? item : THROW_CCE()));
    destination.e(tmp$ret$2);
  }
  var p = destination;
  var name = words($this, p.o(0));
  var extra = drop(p, 3);
  // Inline function 'kotlin.require' call
  if (!(p.j() >= 3 && words($this, p.o(1)).j() === 3 && words($this, p.o(2)).j() === 3)) {
    var message = 'x y z | dx dy dz bekleniyor';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp = name.o(0);
  var tmp_0 = free ? _Char___init__impl__6a9atx(32) : single_2(name.o(1));
  // Inline function 'kotlin.collections.map' call
  var this_1 = words($this, p.o(1));
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_0 = this_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    var tmp$ret$8 = new Formula(item_0);
    destination_0.e(tmp$ret$8);
  }
  var tmp_1 = destination_0;
  // Inline function 'kotlin.collections.map' call
  var this_2 = words($this, p.o(2));
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_1 = this_2.g();
  while (_iterator__ex2g4s_1.h()) {
    var item_1 = _iterator__ex2g4s_1.i();
    var tmp$ret$11 = new Formula(item_1);
    destination_1.e(tmp$ret$11);
  }
  var tmp_2 = destination_1;
  // Inline function 'kotlin.collections.filterNot' call
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination_2 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_2 = extra.g();
  while (_iterator__ex2g4s_2.h()) {
    var element = _iterator__ex2g4s_2.i();
    if (!startsWith_0(element, 'if ')) {
      destination_2.e(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_2, 10));
  var _iterator__ex2g4s_3 = destination_2.g();
  while (_iterator__ex2g4s_3.h()) {
    var item_2 = _iterator__ex2g4s_3.i();
    var tmp$ret$17 = loop($this, item_2);
    destination_3.e(tmp$ret$17);
  }
  var tmp_3 = destination_3;
  var tmp$ret$18;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s_4 = extra.g();
    while (_iterator__ex2g4s_4.h()) {
      var element_0 = _iterator__ex2g4s_4.i();
      if (startsWith_0(element_0, 'if ')) {
        tmp$ret$18 = element_0;
        break $l$block;
      }
    }
    tmp$ret$18 = null;
  }
  var tmp0_safe_receiver = tmp$ret$18;
  var tmp_4;
  if (tmp0_safe_receiver == null) {
    tmp_4 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_4 = new Formula(drop_0(tmp0_safe_receiver, 3));
  }
  return new BoxLine(tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4);
}
function shapeLine($this, s, round) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = split(s, [' | ']);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    // Inline function 'kotlin.text.trim' call
    var tmp$ret$2 = toString_1(trim(isCharSequence(item) ? item : THROW_CCE()));
    destination.e(tmp$ret$2);
  }
  var p = destination;
  var name = words($this, p.o(0));
  // Inline function 'kotlin.require' call
  if (!(p.j() >= 3 && listOf_0(['xz', 'yz', 'xy']).y(name.o(1)))) {
    var message = 'par\xE7a d\xFCzlem | k\xF6\u015Feler | ba\u015Flang\u0131\xE7 kal\u0131nl\u0131k bekleniyor';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp;
  if (round) {
    tmp = words($this, p.o(1));
  } else {
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = split(p.o(1), [' ; ']);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      // Inline function 'kotlin.also' call
      var this_1 = words(Companion_getInstance_16(), element);
      // Inline function 'kotlin.require' call
      if (!(this_1.j() === 2)) {
        var message_0 = 'k\xF6\u015Fe iki say\u0131d\u0131r: ' + element;
        throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
      }
      var list = this_1;
      addAll(destination_0, list);
    }
    tmp = destination_0;
  }
  var points = tmp;
  // Inline function 'kotlin.require' call
  if (!(round ? points.j() === 3 : points.j() >= 6)) {
    var message_1 = 'k\xF6\u015Fe eksik';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
  }
  // Inline function 'kotlin.also' call
  var this_2 = words($this, p.o(2));
  // Inline function 'kotlin.require' call
  if (!(this_2.j() === 2)) {
    var message_2 = 'ba\u015Flang\u0131\xE7 ve kal\u0131nl\u0131k bekleniyor';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_2));
  }
  // Inline function 'kotlin.collections.component1' call
  var from = this_2.o(0);
  // Inline function 'kotlin.collections.component2' call
  var thick = this_2.o(1);
  var extra = drop(p, 3);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = extra.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_0 = _iterator__ex2g4s_1.i();
    if (!startsWith_0(element_0, 'if ') && Companion_getInstance_16().vp_1.c9(element_0)) {
      destination_1.e(element_0);
    }
  }
  var loops = destination_1;
  var free = getOrNull_0(name, 2) === 'free';
  var tmp$ret$24;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s_2 = extra.g();
    while (_iterator__ex2g4s_2.h()) {
      var element_1 = _iterator__ex2g4s_2.i();
      if (!startsWith_0(element_1, 'if ') && !loops.y(element_1)) {
        tmp$ret$24 = element_1;
        break $l$block;
      }
    }
    tmp$ret$24 = null;
  }
  var tmp0_safe_receiver = tmp$ret$24;
  var tmp_0;
  if (tmp0_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_0 = words($this, tmp0_safe_receiver);
  }
  // Inline function 'kotlin.collections.orEmpty' call
  var tmp0_elvis_lhs = tmp_0;
  var cut = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  // Inline function 'kotlin.require' call
  if (!(free || round || cut.j() >= 3)) {
    var message_3 = 'kesilecek boy en kal\u0131nl\u0131k eksik';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_3));
  }
  var form = round && cut.n() ? PartShape_CIRCLE_getInstance() : getOrNull_0(cut, 3) === 'iso' ? PartShape_ISOSCELES_TRIANGLE_getInstance() : getOrNull_0(cut, 3) === 'right' ? PartShape_RIGHT_TRIANGLE_getInstance() : PartShape_RECTANGLE_getInstance();
  var tmp_1 = name.o(0);
  var tmp_2 = name.o(1);
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(points, 10));
  var _iterator__ex2g4s_3 = points.g();
  while (_iterator__ex2g4s_3.h()) {
    var item_0 = _iterator__ex2g4s_3.i();
    var tmp$ret$33 = new Formula(item_0);
    destination_2.e(tmp$ret$33);
  }
  var tmp_3 = destination_2;
  var tmp_4 = new Formula(from);
  var tmp_5 = new Formula(thick);
  // Inline function 'kotlin.collections.map' call
  var this_3 = free ? emptyList() : round && cut.n() ? listOf_0([points.o(2), points.o(2), thick]) : take(cut, 3);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var _iterator__ex2g4s_4 = this_3.g();
  while (_iterator__ex2g4s_4.h()) {
    var item_1 = _iterator__ex2g4s_4.i();
    var tmp$ret$36 = new Formula(item_1);
    destination_3.e(tmp$ret$36);
  }
  var tmp_6 = destination_3;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(loops, 10));
  var _iterator__ex2g4s_5 = loops.g();
  while (_iterator__ex2g4s_5.h()) {
    var item_2 = _iterator__ex2g4s_5.i();
    var tmp$ret$39 = loop($this, item_2);
    destination_4.e(tmp$ret$39);
  }
  var tmp_7 = destination_4;
  var tmp$ret$40;
  $l$block_0: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s_6 = extra.g();
    while (_iterator__ex2g4s_6.h()) {
      var element_2 = _iterator__ex2g4s_6.i();
      if (startsWith_0(element_2, 'if ')) {
        tmp$ret$40 = element_2;
        break $l$block_0;
      }
    }
    tmp$ret$40 = null;
  }
  var tmp1_safe_receiver = tmp$ret$40;
  var tmp_8;
  if (tmp1_safe_receiver == null) {
    tmp_8 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_8 = new Formula(drop_0(tmp1_safe_receiver, 3));
  }
  return new ShapeLine(tmp_1, tmp_2, round, tmp_3, tmp_4, tmp_5, tmp_6, form, tmp_7, tmp_8);
}
function repeat($this, scope, loops, depth, body) {
  depth = depth === VOID ? 0 : depth;
  if (depth === loops.j())
    return body();
  var l = loops.o(depth);
  var inductionVariable = numberToInt(PlanMath_getInstance().rx(l.dy_1.zx(scope)));
  var last = numberToInt(PlanMath_getInstance().rx(l.ey_1.zx(scope)));
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      scope.ay(l.cy_1, i);
      repeat($this, scope, loops, depth + 1 | 0, body);
    }
     while (!(i === last));
  scope.by(l.cy_1);
}
function build($this, v, lets, vars, boxes, shapes, cuts, cells, span, tall, roll) {
  var scope = new PlanScope(v.bx_1, toMutableMap(v.ax_1));
  var _iterator__ex2g4s = lets.g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var name = _destruct__k2r9zo.va();
    var f = _destruct__k2r9zo.wa();
    scope.ay(name, f.zx(scope));
  }
  var m = new PlanMaker();
  var ok = {_v: true};
  var _iterator__ex2g4s_0 = boxes.g();
  while (_iterator__ex2g4s_0.h()) {
    var b = _iterator__ex2g4s_0.i();
    repeat($this, scope, b.jy_1, VOID, PlanRecipe$Companion$build$lambda(b, scope, ok, m));
  }
  var _iterator__ex2g4s_1 = shapes.g();
  while (_iterator__ex2g4s_1.h()) {
    var b_0 = _iterator__ex2g4s_1.i();
    repeat($this, scope, b_0.ty_1, VOID, PlanRecipe$Companion$build$lambda_0(b_0, scope, ok, m));
  }
  var _iterator__ex2g4s_2 = cuts.g();
  while (_iterator__ex2g4s_2.h()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s_2.i();
    var name_0 = _destruct__k2r9zo_0.va();
    var f_0 = _destruct__k2r9zo_0.wa();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(f_0, 10));
    var _iterator__ex2g4s_3 = f_0.g();
    while (_iterator__ex2g4s_3.h()) {
      var item = _iterator__ex2g4s_3.i();
      var tmp$ret$2 = tidy(Companion_getInstance_16(), item.zx(scope));
      destination.e(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.component1' call
    var l = destination.o(0);
    // Inline function 'kotlin.collections.component2' call
    var w = destination.o(1);
    // Inline function 'kotlin.collections.component3' call
    var t = destination.o(2);
    // Inline function 'kotlin.collections.component4' call
    var n = destination.o(3);
    if (l <= 0 || w <= 0 || t < 0) {
      ok._v = false;
    } else if (n >= 1) {
      m.ox(name_0, l, w, t, numberToInt(n));
    }
  }
  // Inline function 'kotlin.collections.mutableListOf' call
  var heights = ArrayList_init_$Create$();
  var _iterator__ex2g4s_4 = cells.g();
  while (_iterator__ex2g4s_4.h()) {
    var _destruct__k2r9zo_1 = _iterator__ex2g4s_4.i();
    var f_1 = _destruct__k2r9zo_1.va();
    var loops = _destruct__k2r9zo_1.wa();
    repeat($this, scope, loops, VOID, PlanRecipe$Companion$build$lambda_1(heights, f_1, scope));
  }
  if (!ok._v) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element = -1.0;
    heights.e(element);
  }
  var tmp;
  if (roll == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = rollLayout(Companion_getInstance_16(), m.px(), roll.zx(scope));
  }
  var cloth = tmp;
  if (!(roll == null) && cloth == null) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = -1.0;
    heights.e(element_0);
  }
  var tmp_0;
  if (span == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    var tmp_1 = PlanMath_getInstance();
    var tmp0_safe_receiver = getOrNull_0(span, 3);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.zx(scope);
    // Inline function 'kotlin.math.floor' call
    var x = tmp_1.qx(v.bx_1, tmp1_elvis_lhs == null ? scope.yx('t') : tmp1_elvis_lhs, span.o(1).zx(scope), span.o(2).zx(scope));
    tmp_0 = Math.floor(x);
  }
  var tmp2_elvis_lhs = tmp_0;
  var limit = tmp2_elvis_lhs == null ? 0.0 : tmp2_elvis_lhs;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator = m.ix_1.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var it = iterator.i();
  var maxValue = it.vr_1 + it.yr_1;
  while (iterator.h()) {
    var it_0 = iterator.i();
    var v_0 = it_0.vr_1 + it_0.yr_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a = maxValue;
    maxValue = Math.max(a, v_0);
  }
  var high = maxValue;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_0 = m.ix_1.g();
  if (!iterator_0.h())
    throw NoSuchElementException_init_$Create$();
  var it_1 = iterator_0.i();
  var maxValue_0 = it_1.tr_1 + it_1.wr_1;
  while (iterator_0.h()) {
    var it_2 = iterator_0.i();
    var v_1 = it_2.tr_1 + it_2.wr_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_0 = maxValue_0;
    maxValue_0 = Math.max(a_0, v_1);
  }
  var tmp_2 = maxValue_0;
  // Inline function 'kotlin.collections.minOf' call
  var iterator_1 = m.ix_1.g();
  if (!iterator_1.h())
    throw NoSuchElementException_init_$Create$();
  var minValue = iterator_1.i().tr_1;
  while (iterator_1.h()) {
    var v_2 = iterator_1.i().tr_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a_1 = minValue;
    minValue = Math.min(a_1, v_2);
  }
  // Inline function 'kotlin.math.min' call
  var b_1 = minValue;
  var tmp_3 = tmp_2 - Math.min(0.0, b_1);
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_2 = m.ix_1.g();
  if (!iterator_2.h())
    throw NoSuchElementException_init_$Create$();
  var it_3 = iterator_2.i();
  var maxValue_1 = it_3.ur_1 + it_3.xr_1;
  while (iterator_2.h()) {
    var it_4 = iterator_2.i();
    var v_3 = it_4.ur_1 + it_4.xr_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_2 = maxValue_1;
    maxValue_1 = Math.max(a_2, v_3);
  }
  var tmp_4 = maxValue_1;
  // Inline function 'kotlin.collections.minOf' call
  var iterator_3 = m.ix_1.g();
  if (!iterator_3.h())
    throw NoSuchElementException_init_$Create$();
  var minValue_0 = iterator_3.i().ur_1;
  while (iterator_3.h()) {
    var v_4 = iterator_3.i().ur_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a_3 = minValue_0;
    minValue_0 = Math.min(a_3, v_4);
  }
  // Inline function 'kotlin.math.min' call
  var b_2 = minValue_0;
  var tmp_5 = tmp_4 - Math.min(0.0, b_2);
  var tmp_6 = m.px();
  // Inline function 'kotlin.collections.ifEmpty' call
  var tmp_7;
  if (heights.n()) {
    tmp_7 = listOf(1000.0);
  } else {
    tmp_7 = heights;
  }
  var tmp_8 = tmp_7;
  var tmp4_safe_receiver = span == null ? null : span.o(0);
  var tmp5_elvis_lhs = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.zx(scope);
  var tmp_9 = tmp5_elvis_lhs == null ? 0.0 : tmp5_elvis_lhs;
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(vars, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_5 = vars.g();
  while (_iterator__ex2g4s_5.h()) {
    var element_1 = _iterator__ex2g4s_5.i();
    var name_1 = element_1.va();
    var f_2 = element_1.wa();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(name_1, f_2.zx(scope));
    destination_0.b3(pair.ta_1, pair.ua_1);
  }
  var tmp_10 = destination_0;
  var tmp_11;
  if (cloth == null) {
    tmp_11 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_11 = mapOf(to('metres', cloth.lr_1 / 1000));
  }
  var tmp7_elvis_lhs = tmp_11;
  var tmp_12 = plus_1(tmp_10, tmp7_elvis_lhs == null ? emptyMap() : tmp7_elvis_lhs);
  var tmp9_elvis_lhs = tall == null ? null : tall.zx(scope);
  var tmp_13;
  if (tmp9_elvis_lhs == null) {
    // Inline function 'kotlin.math.max' call
    tmp_13 = Math.max(high, 0.0);
  } else {
    tmp_13 = tmp9_elvis_lhs;
  }
  return new PlanModel(tmp_3, tmp_5, high, m.ix_1, tmp_6, tmp_8, tmp_9, limit, VOID, VOID, tmp_12, VOID, cloth, tmp_13);
}
function rollLayout($this, parts, width) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(parts, Collection)) {
      tmp = parts.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = parts.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.gr_1 > width + 1.0E-6) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  if (tmp$ret$0)
    return null;
  // Inline function 'kotlin.collections.mutableListOf' call
  var pieces = ArrayList_init_$Create$();
  var x = 0.0;
  var next = 0.0;
  var y = 0.0;
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_0 = PlanRecipe$Companion$rollLayout$lambda;
  var tmp$ret$4 = new sam$kotlin_Comparator$0_11(tmp_0);
  var _iterator__ex2g4s_0 = sortedWith(parts, tmp$ret$4).g();
  while (_iterator__ex2g4s_0.h()) {
    var p = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.repeat' call
    var times = p.ir_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (y + p.gr_1 > width + 1.0E-6) {
          x = next;
          y = 0.0;
        }
        if (y === 0.0)
          next = x + p.fr_1;
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = new RollPiece(p.er_1, x, y, p.fr_1, p.gr_1);
        pieces.e(element_0);
        y = y + p.gr_1;
      }
       while (inductionVariable < times);
  }
  // Inline function 'kotlin.math.ceil' call
  var x_0 = next / 100 - 1.0E-9;
  var tmp$ret$8 = Math.ceil(x_0);
  return new RollLayout(width, tmp$ret$8 * 100, pieces);
}
function tidy($this, x) {
  return PlanMath_getInstance().rx(x * 10) / 10;
}
function sam$kotlin_Comparator$0_11(function_0) {
  this.vy_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_11).h9 = function (a, b) {
  return this.vy_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_11).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_11).s1 = function () {
  return this.vy_1;
};
protoOf(sam$kotlin_Comparator$0_11).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function PlanRecipe$Companion$parse$lambda($lets, $vars, $boxes, $shapes, $cuts, $cells, $span, $tall, $roll) {
  return function (v) {
    return build(Companion_getInstance_16(), v, $lets, $vars, $boxes, $shapes, $cuts, $cells, $span._v, $tall._v, $roll._v);
  };
}
function PlanRecipe$Companion$build$lambda($b, $scope, $ok, $m) {
  return function () {
    var tmp;
    if (!($b.ky_1 == null) && $b.ky_1.zx($scope) === 0.0) {
      return Unit_instance;
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = $b.hy_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = tidy(Companion_getInstance_16(), item.zx($scope));
      destination.e(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.component1' call
    var x = destination.o(0);
    // Inline function 'kotlin.collections.component2' call
    var y = destination.o(1);
    // Inline function 'kotlin.collections.component3' call
    var z = destination.o(2);
    // Inline function 'kotlin.collections.map' call
    var this_1 = $b.iy_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_0 = this_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      var tmp$ret$8 = tidy(Companion_getInstance_16(), item_0.zx($scope));
      destination_0.e(tmp$ret$8);
    }
    // Inline function 'kotlin.collections.component1' call
    var dx = destination_0.o(0);
    // Inline function 'kotlin.collections.component2' call
    var dy = destination_0.o(1);
    // Inline function 'kotlin.collections.component3' call
    var dz = destination_0.o(2);
    var tmp_0;
    if (dx <= 0 || dy <= 0 || dz <= 0) {
      $ok._v = false;
      tmp_0 = Unit_instance;
    }
    var tmp_1;
    if ($b.gy_1 === _Char___init__impl__6a9atx(32)) {
      $m.lx($b.fy_1, x, y, z, dx, dy, dz);
      tmp_1 = Unit_instance;
    } else {
      $m.kx($b.fy_1, x, y, z, dx, dy, dz, $b.gy_1);
      tmp_1 = Unit_instance;
    }
    return Unit_instance;
  };
}
function PlanRecipe$Companion$build$lambda_0($b, $scope, $ok, $m) {
  return function () {
    var tmp;
    if (!($b.uy_1 == null) && $b.uy_1.zx($scope) === 0.0) {
      return Unit_instance;
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = $b.oy_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = item.zx($scope);
      destination.e(tmp$ret$2);
    }
    var n = destination;
    var tmp_0;
    if (!$b.ny_1) {
      // Inline function 'kotlin.collections.map' call
      var this_1 = chunked(n, 2);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var item_0 = _iterator__ex2g4s_0.i();
        // Inline function 'kotlin.collections.component1' call
        var u = item_0.o(0);
        // Inline function 'kotlin.collections.component2' call
        var w = item_0.o(1);
        var tmp$ret$5 = to(u, w);
        destination_0.e(tmp$ret$5);
      }
      tmp_0 = destination_0;
    } else {
      // Inline function 'kotlin.collections.List' call
      // Inline function 'kotlin.collections.MutableList' call
      var list = ArrayList_init_$Create$_0(40);
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < 40)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var a = 2 * 3.141592653589793 * index / 40;
          var tmp_1 = n.o(0);
          var tmp_2 = n.o(2) / 2;
          // Inline function 'kotlin.math.cos' call
          var tmp_3 = tmp_1 + tmp_2 * Math.cos(a);
          var tmp_4 = n.o(1);
          var tmp_5 = n.o(2) / 2;
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$14 = Math.sin(a);
          var tmp$ret$12 = to(tmp_3, tmp_4 + tmp_5 * tmp$ret$14);
          list.e(tmp$ret$12);
        }
         while (inductionVariable < 40);
      tmp_0 = list;
    }
    var at = tmp_0;
    var from = $b.py_1.zx($scope);
    var thick = $b.qy_1.zx($scope);
    var tmp_6;
    if (thick <= 0 || ($b.ny_1 && n.o(2) <= 0)) {
      $ok._v = false;
      return Unit_instance;
    }
    $m.mx($b.ly_1, new PlanShape($b.my_1, at, $b.ny_1 ? n : null), from, thick, $b.ry_1.n());
    var tmp_7;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!$b.ry_1.n()) {
      // Inline function 'kotlin.collections.map' call
      var this_2 = $b.ry_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_1 = this_2.g();
      while (_iterator__ex2g4s_1.h()) {
        var item_1 = _iterator__ex2g4s_1.i();
        var tmp$ret$18 = tidy(Companion_getInstance_16(), item_1.zx($scope));
        destination_1.e(tmp$ret$18);
      }
      // Inline function 'kotlin.collections.component1' call
      var l = destination_1.o(0);
      // Inline function 'kotlin.collections.component2' call
      var w_0 = destination_1.o(1);
      // Inline function 'kotlin.collections.component3' call
      var t = destination_1.o(2);
      var tmp_8;
      if (l <= 0 || w_0 <= 0 || t <= 0) {
        $ok._v = false;
        tmp_8 = Unit_instance;
      } else {
        $m.nx($b.ly_1, l, w_0, t, 1, $b.sy_1);
        tmp_8 = Unit_instance;
      }
      tmp_7 = tmp_8;
    }
    return Unit_instance;
  };
}
function PlanRecipe$Companion$build$lambda_1($heights, $f, $scope) {
  return function () {
    var tmp0 = $heights;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = $f.zx($scope);
    tmp0.e(element);
    return Unit_instance;
  };
}
function PlanRecipe$Companion$rollLayout$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.fr_1;
  var tmp$ret$2 = a.fr_1;
  return compareValues(tmp, tmp$ret$2);
}
function Companion_16() {
  Companion_instance_16 = this;
  this.up_1 = 'b_';
  this.vp_1 = Regex_init_$Create$('^[a-z]+=.+\\.\\.');
  this.wp_1 = 40;
}
protoOf(Companion_16).xp = function (source) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var inputs = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var lets = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var vars = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var boxes = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var shapes = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var cells = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var notes = ArrayList_init_$Create$();
  var head = null;
  // Inline function 'kotlin.collections.mutableListOf' call
  var cuts = ArrayList_init_$Create$();
  var span = {_v: null};
  var tall = {_v: null};
  var roll = {_v: null};
  var iterator = lines(source).g();
  var index = 0;
  $l$loop: while (iterator.h()) {
    var n = index;
    index = index + 1 | 0;
    var raw = iterator.i();
    // Inline function 'kotlin.text.trim' call
    var this_0 = substringBefore(raw, ' #');
    var line = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(line) === 0) {
      tmp = true;
    } else {
      tmp = startsWith_0(line, '#');
    }
    if (tmp)
      continue $l$loop;
    var word = substringBefore_0(line, _Char___init__impl__6a9atx(32));
    // Inline function 'kotlin.text.trim' call
    var this_1 = substringAfter(line, _Char___init__impl__6a9atx(32), '');
    var rest = toString_1(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
    try {
      switch (word) {
        case 'plan':
          head = words(this, rest);
          break;
        case 'in':
          // Inline function 'kotlin.let' call

          var destruct = words(this, rest);
          // Inline function 'kotlin.collections.component1' call

          var k = destruct.o(0);
          // Inline function 'kotlin.collections.component2' call

          var v = destruct.o(1);
          // Inline function 'kotlin.collections.component3' call

          var a = destruct.o(2);
          // Inline function 'kotlin.collections.component4' call

          var b = destruct.o(3);
          // Inline function 'kotlin.collections.plusAssign' call

          var element = new PlanInput(k, toDouble(v), toDouble(a), toDouble(b));
          inputs.e(element);
          break;
        case 'opt':
          // Inline function 'kotlin.let' call

          var o = words(this, rest);
          // Inline function 'kotlin.collections.filterIndexed' call

          var tmp0 = drop(o, 1);
          // Inline function 'kotlin.collections.filterIndexedTo' call

          var destination = ArrayList_init_$Create$();
          // Inline function 'kotlin.collections.forEachIndexed' call

          var index_0 = 0;
          var _iterator__ex2g4s = tmp0.g();
          while (_iterator__ex2g4s.h()) {
            var item = _iterator__ex2g4s.i();
            var _unary__edvuaz = index_0;
            index_0 = _unary__edvuaz + 1 | 0;
            if ((checkIndexOverflow(_unary__edvuaz) % 2 | 0) === 0) {
              destination.e(item);
            }
          }

          // Inline function 'kotlin.collections.map' call

          // Inline function 'kotlin.collections.mapTo' call

          var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
          var _iterator__ex2g4s_0 = destination.g();
          while (_iterator__ex2g4s_0.h()) {
            var item_0 = _iterator__ex2g4s_0.i();
            var tmp$ret$27 = toDouble(item_0);
            destination_0.e(tmp$ret$27);
          }

          var numbers = destination_0;
          // Inline function 'kotlin.collections.plusAssign' call

          var element_0 = new PlanInput(o.o(0), first(numbers), min(numbers), max(numbers));
          inputs.e(element_0);
          // Inline function 'kotlin.collections.plusAssign' call

          var element_1 = to(word, rest);
          notes.e(element_1);
          break;
        case 'buy':
          var _iterator__ex2g4s_1 = words(this, rest).g();
          while (_iterator__ex2g4s_1.h()) {
            var item_1 = _iterator__ex2g4s_1.i();
            // Inline function 'kotlin.collections.plusAssign' call
            var element_2 = to('b_' + replace(substringBefore_0(item_1, _Char___init__impl__6a9atx(61)), _Char___init__impl__6a9atx(45), _Char___init__impl__6a9atx(95)), new Formula(substringAfter(item_1, _Char___init__impl__6a9atx(61), '1')));
            vars.e(element_2);
            // Inline function 'kotlin.collections.plusAssign' call
            var element_3 = to(word, substringBefore_0(item_1, _Char___init__impl__6a9atx(61)));
            notes.e(element_3);
          }

          break;
        case 'cut':
          // Inline function 'kotlin.let' call

          var it = words(this, rest);
          var tmp_0 = it.o(0);
          // Inline function 'kotlin.collections.map' call

          var this_2 = drop(it, 1);
          // Inline function 'kotlin.collections.mapTo' call

          var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
          var _iterator__ex2g4s_2 = this_2.g();
          while (_iterator__ex2g4s_2.h()) {
            var item_2 = _iterator__ex2g4s_2.i();
            var tmp$ret$36 = new Formula(item_2);
            destination_1.e(tmp$ret$36);
          }

          // Inline function 'kotlin.collections.plusAssign' call

          var element_4 = to(tmp_0, destination_1);
          cuts.e(element_4);
          break;
        case 'let':
          // Inline function 'kotlin.collections.plusAssign' call

          var element_5 = named(this, rest);
          lets.e(element_5);
          break;
        case 'var':
          // Inline function 'kotlin.collections.plusAssign' call

          var element_6 = named(this, rest);
          vars.e(element_6);
          break;
        case 'tall':
          tall._v = new Formula(rest);
          break;
        case 'roll':
          roll._v = new Formula(rest);
          break;
        case 'span':
          // Inline function 'kotlin.collections.map' call

          var this_3 = words(this, rest);
          // Inline function 'kotlin.collections.mapTo' call

          var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
          var _iterator__ex2g4s_3 = this_3.g();
          while (_iterator__ex2g4s_3.h()) {
            var item_3 = _iterator__ex2g4s_3.i();
            var tmp$ret$42 = new Formula(item_3);
            destination_2.e(tmp$ret$42);
          }

          span._v = destination_2;
          break;
        case 'cell':
          // Inline function 'kotlin.let' call

          var p = split(rest, [' | ']);
          // Inline function 'kotlin.text.trim' call

          var this_4 = p.o(0);
          var tmp$ret$45 = toString_1(trim(isCharSequence(this_4) ? this_4 : THROW_CCE()));
          var tmp_1 = new Formula(tmp$ret$45);
          var tmp0_0 = drop(p, 1);
          var tmp2_map_this = Companion_getInstance_16();
          // Inline function 'kotlin.collections.map' call

          // Inline function 'kotlin.collections.mapTo' call

          var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp0_0, 10));
          var _iterator__ex2g4s_4 = tmp0_0.g();
          while (_iterator__ex2g4s_4.h()) {
            var item_4 = _iterator__ex2g4s_4.i();
            var tmp$ret$48 = loop(tmp2_map_this, item_4);
            destination_3.e(tmp$ret$48);
          }

          // Inline function 'kotlin.collections.plusAssign' call

          var element_7 = to(tmp_1, destination_3);
          cells.e(element_7);
          break;
        case 'box':
        case 'free':
          // Inline function 'kotlin.collections.plusAssign' call

          var element_8 = boxLine(this, rest, word === 'free');
          boxes.e(element_8);
          break;
        case 'prism':
        case 'round':
          // Inline function 'kotlin.collections.plusAssign' call

          var element_9 = shapeLine(this, rest, word === 'round');
          shapes.e(element_9);
          break;
        default:
          // Inline function 'kotlin.collections.plusAssign' call

          var element_10 = to(word, rest);
          notes.e(element_10);
          break;
      }
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
        var tmp1_safe_receiver = head;
        throw IllegalArgumentException_init_$Create$_0('' + (tmp1_safe_receiver == null ? null : firstOrNull(tmp1_safe_receiver)) + ' ' + (n + 1 | 0) + '. sat\u0131r: ' + line + ' \u2192 ' + e.message);
      } else {
        throw $p;
      }
    }
  }
  var tmp0_1 = head;
  var tmp$ret$53;
  $l$block: {
    // Inline function 'kotlin.requireNotNull' call
    if (tmp0_1 == null) {
      var message = 'plan sat\u0131r\u0131 yok';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    } else {
      tmp$ret$53 = tmp0_1;
      break $l$block;
    }
  }
  var _destruct__k2r9zo = tmp$ret$53;
  // Inline function 'kotlin.collections.component1' call
  var id = _destruct__k2r9zo.o(0);
  // Inline function 'kotlin.collections.component2' call
  var kind = _destruct__k2r9zo.o(1);
  // Inline function 'kotlin.collections.component3' call
  var style = _destruct__k2r9zo.o(2);
  // Inline function 'kotlin.collections.component4' call
  var stock = _destruct__k2r9zo.o(3);
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$59 = kind.toUpperCase();
  var tmp_2 = valueOf_0(tmp$ret$59);
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$61 = style.toUpperCase();
  var tmp_3 = valueOf_1(tmp$ret$61);
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$63 = stock.toUpperCase();
  var tmp_4 = valueOf(tmp$ret$63);
  var design = new PlanDesign(id, tmp_2, tmp_3, tmp_4, inputs, PlanRecipe$Companion$parse$lambda(lets, vars, boxes, shapes, cuts, cells, span, tall, roll));
  var tmp_5 = !(span._v == null);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_4 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_5 = boxes.g();
  while (_iterator__ex2g4s_5.h()) {
    var element_11 = _iterator__ex2g4s_5.i();
    if (!(element_11.gy_1 === _Char___init__impl__6a9atx(32))) {
      destination_4.e(element_11);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_4, 10));
  var _iterator__ex2g4s_6 = destination_4.g();
  while (_iterator__ex2g4s_6.h()) {
    var item_5 = _iterator__ex2g4s_6.i();
    var tmp$ret$70 = item_5.fy_1;
    destination_5.e(tmp$ret$70);
  }
  var tmp_6 = destination_5;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_6 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_7 = shapes.g();
  while (_iterator__ex2g4s_7.h()) {
    var element_12 = _iterator__ex2g4s_7.i();
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!element_12.ry_1.n()) {
      destination_6.e(element_12);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_7 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_6, 10));
  var _iterator__ex2g4s_8 = destination_6.g();
  while (_iterator__ex2g4s_8.h()) {
    var item_6 = _iterator__ex2g4s_8.i();
    var tmp$ret$77 = item_6.ly_1;
    destination_7.e(tmp$ret$77);
  }
  var tmp_7 = plus(tmp_6, destination_7);
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_8 = ArrayList_init_$Create$_0(collectionSizeOrDefault(cuts, 10));
  var _iterator__ex2g4s_9 = cuts.g();
  while (_iterator__ex2g4s_9.h()) {
    var item_7 = _iterator__ex2g4s_9.i();
    var tmp$ret$80 = item_7.ta_1;
    destination_8.e(tmp$ret$80);
  }
  return new PlanRecipe(design, notes, lets, tmp_5, distinct(plus(tmp_7, destination_8)));
};
var Companion_instance_16;
function Companion_getInstance_16() {
  if (Companion_instance_16 == null)
    new Companion_16();
  return Companion_instance_16;
}
function PlanRecipe(design, notes, lets, spans, partKeys) {
  Companion_getInstance_16();
  this.yp_1 = design;
  this.zp_1 = notes;
  this.aq_1 = lets;
  this.bq_1 = spans;
  this.cq_1 = partKeys;
}
function CutLine(openingId, openingLabel, piece, profile, length, quantity, cut, netLength) {
  netLength = netLength === VOID ? length : netLength;
  this.dp_1 = openingId;
  this.ep_1 = openingLabel;
  this.fp_1 = piece;
  this.gp_1 = profile;
  this.hp_1 = length;
  this.ip_1 = quantity;
  this.jp_1 = cut;
  this.kp_1 = netLength;
}
protoOf(CutLine).toString = function () {
  return 'CutLine(openingId=' + this.dp_1 + ', openingLabel=' + this.ep_1 + ', piece=' + this.fp_1 + ', profile=' + this.gp_1 + ', length=' + this.hp_1 + ', quantity=' + this.ip_1 + ', cut=' + this.jp_1.toString() + ', netLength=' + this.kp_1 + ')';
};
protoOf(CutLine).hashCode = function () {
  var result = getStringHashCode(this.dp_1);
  result = imul_0(result, 31) + getStringHashCode(this.ep_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.fp_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.gp_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.hp_1) | 0;
  result = imul_0(result, 31) + this.ip_1 | 0;
  result = imul_0(result, 31) + this.jp_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.kp_1) | 0;
  return result;
};
protoOf(CutLine).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CutLine))
    return false;
  if (!(this.dp_1 === other.dp_1))
    return false;
  if (!(this.ep_1 === other.ep_1))
    return false;
  if (!(this.fp_1 === other.fp_1))
    return false;
  if (!(this.gp_1 === other.gp_1))
    return false;
  if (!equals(this.hp_1, other.hp_1))
    return false;
  if (!(this.ip_1 === other.ip_1))
    return false;
  if (!this.jp_1.equals(other.jp_1))
    return false;
  if (!equals(this.kp_1, other.kp_1))
    return false;
  return true;
};
function GlassLine(openingId, openingLabel, name, width, height, quantity) {
  this.lp_1 = openingId;
  this.mp_1 = openingLabel;
  this.np_1 = name;
  this.op_1 = width;
  this.pp_1 = height;
  this.qp_1 = quantity;
}
protoOf(GlassLine).wy = function () {
  return this.op_1 * this.pp_1 / 1000000.0 * this.qp_1;
};
protoOf(GlassLine).toString = function () {
  return 'GlassLine(openingId=' + this.lp_1 + ', openingLabel=' + this.mp_1 + ', name=' + this.np_1 + ', width=' + this.op_1 + ', height=' + this.pp_1 + ', quantity=' + this.qp_1 + ')';
};
protoOf(GlassLine).hashCode = function () {
  var result = getStringHashCode(this.lp_1);
  result = imul_0(result, 31) + getStringHashCode(this.mp_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.np_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.op_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.pp_1) | 0;
  result = imul_0(result, 31) + this.qp_1 | 0;
  return result;
};
protoOf(GlassLine).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof GlassLine))
    return false;
  if (!(this.lp_1 === other.lp_1))
    return false;
  if (!(this.mp_1 === other.mp_1))
    return false;
  if (!(this.np_1 === other.np_1))
    return false;
  if (!equals(this.op_1, other.op_1))
    return false;
  if (!equals(this.pp_1, other.pp_1))
    return false;
  if (!(this.qp_1 === other.qp_1))
    return false;
  return true;
};
function AccessoryLine(name, unit, amount) {
  this.rp_1 = name;
  this.sp_1 = unit;
  this.tp_1 = amount;
}
protoOf(AccessoryLine).toString = function () {
  return 'AccessoryLine(name=' + this.rp_1 + ', unit=' + this.sp_1.toString() + ', amount=' + this.tp_1 + ')';
};
protoOf(AccessoryLine).hashCode = function () {
  var result = getStringHashCode(this.rp_1);
  result = imul_0(result, 31) + this.sp_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.tp_1) | 0;
  return result;
};
protoOf(AccessoryLine).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof AccessoryLine))
    return false;
  if (!(this.rp_1 === other.rp_1))
    return false;
  if (!this.sp_1.equals(other.sp_1))
    return false;
  if (!equals(this.tp_1, other.tp_1))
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
  this.yo_1 = openingId;
  this.zo_1 = openingLabel;
  this.ap_1 = kind;
  this.bp_1 = detail;
}
protoOf(OpeningProblem).toString = function () {
  return 'OpeningProblem(openingId=' + this.yo_1 + ', openingLabel=' + this.zo_1 + ', kind=' + this.ap_1.toString() + ', detail=' + this.bp_1 + ')';
};
protoOf(OpeningProblem).hashCode = function () {
  var result = getStringHashCode(this.yo_1);
  result = imul_0(result, 31) + getStringHashCode(this.zo_1) | 0;
  result = imul_0(result, 31) + this.ap_1.hashCode() | 0;
  result = imul_0(result, 31) + getStringHashCode(this.bp_1) | 0;
  return result;
};
protoOf(OpeningProblem).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof OpeningProblem))
    return false;
  if (!(this.yo_1 === other.yo_1))
    return false;
  if (!(this.zo_1 === other.zo_1))
    return false;
  if (!this.ap_1.equals(other.ap_1))
    return false;
  if (!(this.bp_1 === other.bp_1))
    return false;
  return true;
};
function CutList(cuts, glass, accessories, problems, cautions) {
  cautions = cautions === VOID ? emptyList() : cautions;
  this.to_1 = cuts;
  this.uo_1 = glass;
  this.vo_1 = accessories;
  this.wo_1 = problems;
  this.xo_1 = cautions;
}
protoOf(CutList).cp = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.uo_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.wy();
  }
  return sum;
};
protoOf(CutList).toString = function () {
  return 'CutList(cuts=' + toString_1(this.to_1) + ', glass=' + toString_1(this.uo_1) + ', accessories=' + toString_1(this.vo_1) + ', problems=' + toString_1(this.wo_1) + ', cautions=' + toString_1(this.xo_1) + ')';
};
protoOf(CutList).hashCode = function () {
  var result = hashCode_0(this.to_1);
  result = imul_0(result, 31) + hashCode_0(this.uo_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.vo_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.wo_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.xo_1) | 0;
  return result;
};
protoOf(CutList).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CutList))
    return false;
  if (!equals(this.to_1, other.to_1))
    return false;
  if (!equals(this.uo_1, other.uo_1))
    return false;
  if (!equals(this.vo_1, other.vo_1))
    return false;
  if (!equals(this.wo_1, other.wo_1))
    return false;
  if (!equals(this.xo_1, other.xo_1))
    return false;
  return true;
};
function cutList$entered($system, limitW, limitH) {
  return '' + numberToInt(limitW + 2 * $system.vn_1) + '\xD7' + numberToInt(limitH + 2 * $system.vn_1);
}
function FrameCalculator() {
}
protoOf(FrameCalculator).xy = function (v) {
  return round(v * 2.0) / 2.0;
};
protoOf(FrameCalculator).ro = function (system, openings) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var cuts = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var glass = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.linkedMapOf' call
  var acc = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var problems = ArrayList_init_$Create$();
  var _iterator__ex2g4s = openings.g();
  $l$loop_4: while (_iterator__ex2g4s.h()) {
    var o = _iterator__ex2g4s.i();
    var type = system.yy(o.qo_1);
    if (type == null) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new OpeningProblem(o.lo_1, o.mo_1, Kind_UNKNOWN_TYPE_getInstance(), o.qo_1);
      problems.e(element);
      continue $l$loop_4;
    }
    if (o.po_1 < 1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new OpeningProblem(o.lo_1, o.mo_1, Kind_BAD_QUANTITY_getInstance());
      problems.e(element_0);
      continue $l$loop_4;
    }
    var w = o.no_1 - 2 * system.vn_1;
    var h = o.oo_1 - 2 * system.vn_1;
    if (w < type.go_1 || h < type.ho_1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = new OpeningProblem(o.lo_1, o.mo_1, Kind_TOO_SMALL_getInstance(), cutList$entered(system, type.go_1, type.ho_1));
      problems.e(element_1);
      continue $l$loop_4;
    }
    if (w > type.io_1 || h > type.jo_1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_2 = new OpeningProblem(o.lo_1, o.mo_1, Kind_TOO_LARGE_getInstance(), cutList$entered(system, type.io_1, type.jo_1));
      problems.e(element_2);
      continue $l$loop_4;
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.do_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      var tmp$ret$10 = item.az_1;
      destination.e(tmp$ret$10);
    }
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = distinct(destination);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = tmp0.g();
    while (_iterator__ex2g4s_1.h()) {
      var element_3 = _iterator__ex2g4s_1.i();
      if (system.fz(element_3) == null) {
        destination_0.e(element_3);
      }
    }
    var missing = destination_0;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!missing.n()) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_4 = new OpeningProblem(o.lo_1, o.mo_1, Kind_UNKNOWN_PROFILE_getInstance(), joinToString_0(missing));
      problems.e(element_4);
      continue $l$loop_4;
    }
    // Inline function 'kotlin.collections.map' call
    var this_1 = type.do_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_2 = this_1.g();
    while (_iterator__ex2g4s_2.h()) {
      var item_0 = _iterator__ex2g4s_2.i();
      var net = FrameCalculator_instance.xy(item_0.bz_1.jz(w, h));
      var cutLength = item_0.ez_1 ? FrameCalculator_instance.xy(net + 2 * system.un_1) : net;
      var tmp$ret$18 = new CutLine(o.lo_1, o.mo_1, item_0.zy_1, item_0.az_1, cutLength, imul_0(item_0.cz_1, o.po_1), item_0.dz_1, net);
      destination_1.e(tmp$ret$18);
    }
    var lines = destination_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = type.eo_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_3 = this_2.g();
    while (_iterator__ex2g4s_3.h()) {
      var item_1 = _iterator__ex2g4s_3.i();
      var tmp$ret$21 = new GlassLine(o.lo_1, o.mo_1, item_1.kz_1, FrameCalculator_instance.xy(item_1.lz_1.jz(w, h)), FrameCalculator_instance.xy(item_1.mz_1.jz(w, h)), imul_0(item_1.nz_1, o.po_1));
      destination_2.e(tmp$ret$21);
    }
    var glassLines = destination_2;
    var tmp$ret$22;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_4 = lines.g();
      while (_iterator__ex2g4s_4.h()) {
        var element_5 = _iterator__ex2g4s_4.i();
        if (element_5.kp_1 <= 0) {
          tmp$ret$22 = element_5;
          break $l$block;
        }
      }
      tmp$ret$22 = null;
    }
    var tmp0_safe_receiver = tmp$ret$22;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.fp_1;
    var tmp;
    if (tmp1_elvis_lhs == null) {
      var tmp$ret$24;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_5 = glassLines.g();
        while (_iterator__ex2g4s_5.h()) {
          var element_6 = _iterator__ex2g4s_5.i();
          if (element_6.op_1 <= 0 || element_6.pp_1 <= 0) {
            tmp$ret$24 = element_6;
            break $l$block_0;
          }
        }
        tmp$ret$24 = null;
      }
      var tmp2_safe_receiver = tmp$ret$24;
      tmp = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.np_1;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var badPiece = tmp;
    if (!(badPiece == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_7 = new OpeningProblem(o.lo_1, o.mo_1, Kind_NON_POSITIVE_PIECE_getInstance(), badPiece);
      problems.e(element_7);
      continue $l$loop_4;
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_3 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_6 = lines.g();
    while (_iterator__ex2g4s_6.h()) {
      var element_8 = _iterator__ex2g4s_6.i();
      if (element_8.ip_1 > 0) {
        destination_3.e(element_8);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    addAll(cuts, destination_3);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_4 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_7 = glassLines.g();
    while (_iterator__ex2g4s_7.h()) {
      var element_9 = _iterator__ex2g4s_7.i();
      if (element_9.qp_1 > 0) {
        destination_4.e(element_9);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    addAll(glass, destination_4);
    var _iterator__ex2g4s_8 = type.fo_1.g();
    while (_iterator__ex2g4s_8.h()) {
      var a = _iterator__ex2g4s_8.i();
      var amount = a.qz_1.jz(w, h) * o.po_1;
      if (amount > 0) {
        var key = to(a.oz_1, a.pz_1);
        var tmp3_elvis_lhs = acc.e1(key);
        // Inline function 'kotlin.collections.set' call
        var value = (tmp3_elvis_lhs == null ? 0.0 : tmp3_elvis_lhs) + amount;
        acc.b3(key, value);
      }
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(acc.j());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_9 = acc.h1().g();
  while (_iterator__ex2g4s_9.h()) {
    var item_2 = _iterator__ex2g4s_9.i();
    // Inline function 'kotlin.collections.component1' call
    var k = item_2.a1();
    // Inline function 'kotlin.collections.component2' call
    var v = item_2.b1();
    var tmp$ret$39 = new AccessoryLine(k.ta_1, k.ua_1, k.ua_1.equals(AccessoryUnit_METER_getInstance()) ? v / 1000.0 : round(v));
    destination_5.e(tmp$ret$39);
  }
  var accessories = destination_5;
  return new CutList(cuts, glass, accessories, problems, system.tn_1);
};
protoOf(FrameCalculator).rz = function (system, list, settings, miterAllowance) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = list.to_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = item.gp_1;
    destination.e(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = distinct(destination);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination_0 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = tmp0.g();
  while (_iterator__ex2g4s_0.h()) {
    var element = _iterator__ex2g4s_0.i();
    var tmp0_safe_receiver = system.fz(element);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = new BarStock(element, tmp0_safe_receiver.yn_1, VOID, tmp0_safe_receiver.zn_1, VOID, element);
    }
    var tmp0_safe_receiver_0 = tmp;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination_0.e(tmp0_safe_receiver_0);
    }
  }
  var stocks = destination_0;
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_1 = list.to_1;
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var index = 0;
  var _iterator__ex2g4s_1 = this_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var item_0 = _iterator__ex2g4s_1.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var extra = item_0.jp_1.equals(Cut_MITER_getInstance()) ? miterAllowance : 0.0;
    var tmp$ret$14 = new LinearPart('p' + i, item_0.hp_1 + extra, item_0.ip_1, item_0.ep_1 + ' \xB7 ' + item_0.fp_1, item_0.gp_1);
    destination_1.e(tmp$ret$14);
  }
  var parts = destination_1;
  return LinearOptimizer_instance.vk(stocks, parts, settings);
};
protoOf(FrameCalculator).so = function (system, list, settings, miterAllowance, $super) {
  settings = settings === VOID ? new LinearSettings() : settings;
  miterAllowance = miterAllowance === VOID ? 0.0 : miterAllowance;
  return $super === VOID ? this.rz(system, list, settings, miterAllowance) : $super.rz.call(this, system, list, settings, miterAllowance);
};
var FrameCalculator_instance;
function FrameCalculator_getInstance() {
  return FrameCalculator_instance;
}
function Companion_17() {
}
protoOf(Companion_17).sz = function (value) {
  return new Formula_0(VOID, VOID, value);
};
var Companion_instance_17;
function Companion_getInstance_17() {
  return Companion_instance_17;
}
function $serializer() {
  $serializer_instance = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.Formula', this, 3);
  tmp0_serialDesc.wh('w', true);
  tmp0_serialDesc.wh('h', true);
  tmp0_serialDesc.wh('c', true);
  this.tz_1 = tmp0_serialDesc;
}
protoOf($serializer).pg = function () {
  return this.tz_1;
};
protoOf($serializer).xh = function () {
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
function Formula_0(w, h, c) {
  w = w === VOID ? 0.0 : w;
  h = h === VOID ? 0.0 : h;
  c = c === VOID ? 0.0 : c;
  this.gz_1 = w;
  this.hz_1 = h;
  this.iz_1 = c;
}
protoOf(Formula_0).jz = function (width, height) {
  return this.gz_1 * width + this.hz_1 * height + this.iz_1;
};
protoOf(Formula_0).toString = function () {
  return 'Formula(w=' + this.gz_1 + ', h=' + this.hz_1 + ', c=' + this.iz_1 + ')';
};
protoOf(Formula_0).hashCode = function () {
  var result = getNumberHashCode(this.gz_1);
  result = imul_0(result, 31) + getNumberHashCode(this.hz_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.iz_1) | 0;
  return result;
};
protoOf(Formula_0).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Formula_0))
    return false;
  if (!equals(this.gz_1, other.gz_1))
    return false;
  if (!equals(this.hz_1, other.hz_1))
    return false;
  if (!equals(this.iz_1, other.iz_1))
    return false;
  return true;
};
function _get_$cachedSerializer__te6jhj($this) {
  return $this.uz_1.b1();
}
function Cut$Companion$_anonymous__fr14hf() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.Cut', values_3());
}
var Cut_SQUARE_instance;
var Cut_MITER_instance;
function values_3() {
  return [Cut_SQUARE_getInstance(), Cut_MITER_getInstance()];
}
function Companion_18() {
  Companion_instance_18 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.uz_1 = lazy(tmp_0, Cut$Companion$_anonymous__fr14hf);
}
protoOf(Companion_18).vz = function () {
  return _get_$cachedSerializer__te6jhj(this);
};
var Companion_instance_18;
function Companion_getInstance_18() {
  Cut_initEntries();
  if (Companion_instance_18 == null)
    new Companion_18();
  return Companion_instance_18;
}
var Cut_entriesInitialized;
function Cut_initEntries() {
  if (Cut_entriesInitialized)
    return Unit_instance;
  Cut_entriesInitialized = true;
  Cut_SQUARE_instance = new Cut_0('SQUARE', 0);
  Cut_MITER_instance = new Cut_0('MITER', 1);
  Companion_getInstance_18();
}
function Cut_0(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_19() {
}
var Companion_instance_19;
function Companion_getInstance_19() {
  return Companion_instance_19;
}
function $serializer_0() {
  $serializer_instance_0 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.Profile', this, 5);
  tmp0_serialDesc.wh('key', false);
  tmp0_serialDesc.wh('name', false);
  tmp0_serialDesc.wh('barLength', true);
  tmp0_serialDesc.wh('pricePerBar', true);
  tmp0_serialDesc.wh('kgPerMeter', true);
  this.wz_1 = tmp0_serialDesc;
}
protoOf($serializer_0).pg = function () {
  return this.wz_1;
};
protoOf($serializer_0).xh = function () {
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
  this.wn_1 = key;
  this.xn_1 = name;
  this.yn_1 = barLength;
  this.zn_1 = pricePerBar;
  this.ao_1 = kgPerMeter;
}
protoOf(Profile).toString = function () {
  return 'Profile(key=' + this.wn_1 + ', name=' + this.xn_1 + ', barLength=' + this.yn_1 + ', pricePerBar=' + this.zn_1 + ', kgPerMeter=' + this.ao_1 + ')';
};
protoOf(Profile).hashCode = function () {
  var result = getStringHashCode(this.wn_1);
  result = imul_0(result, 31) + getStringHashCode(this.xn_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.yn_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.zn_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ao_1) | 0;
  return result;
};
protoOf(Profile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Profile))
    return false;
  if (!(this.wn_1 === other.wn_1))
    return false;
  if (!(this.xn_1 === other.xn_1))
    return false;
  if (!equals(this.yn_1, other.yn_1))
    return false;
  if (!equals(this.zn_1, other.zn_1))
    return false;
  if (!equals(this.ao_1, other.ao_1))
    return false;
  return true;
};
function PieceRule$Companion$$childSerializers$_anonymous__7vcfq8() {
  return Companion_getInstance_18().vz();
}
function Companion_20() {
  Companion_instance_20 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.xz_1 = [null, null, null, null, lazy(tmp_0, PieceRule$Companion$$childSerializers$_anonymous__7vcfq8), null];
}
var Companion_instance_20;
function Companion_getInstance_20() {
  if (Companion_instance_20 == null)
    new Companion_20();
  return Companion_instance_20;
}
function $serializer_1() {
  $serializer_instance_1 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.PieceRule', this, 6);
  tmp0_serialDesc.wh('name', false);
  tmp0_serialDesc.wh('profile', false);
  tmp0_serialDesc.wh('length', false);
  tmp0_serialDesc.wh('quantity', false);
  tmp0_serialDesc.wh('cut', true);
  tmp0_serialDesc.wh('welded', true);
  this.yz_1 = tmp0_serialDesc;
}
protoOf($serializer_1).pg = function () {
  return this.yz_1;
};
protoOf($serializer_1).xh = function () {
  var tmp0_cached = Companion_getInstance_20().xz_1;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), StringSerializer_getInstance(), $serializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[4].b1(), BooleanSerializer_getInstance()];
};
var $serializer_instance_1;
function $serializer_getInstance_1() {
  if ($serializer_instance_1 == null)
    new $serializer_1();
  return $serializer_instance_1;
}
function PieceRule(name, profile, length, quantity, cut, welded) {
  Companion_getInstance_20();
  cut = cut === VOID ? Cut_SQUARE_getInstance() : cut;
  welded = welded === VOID ? false : welded;
  this.zy_1 = name;
  this.az_1 = profile;
  this.bz_1 = length;
  this.cz_1 = quantity;
  this.dz_1 = cut;
  this.ez_1 = welded;
}
protoOf(PieceRule).toString = function () {
  return 'PieceRule(name=' + this.zy_1 + ', profile=' + this.az_1 + ', length=' + this.bz_1.toString() + ', quantity=' + this.cz_1 + ', cut=' + this.dz_1.toString() + ', welded=' + this.ez_1 + ')';
};
protoOf(PieceRule).hashCode = function () {
  var result = getStringHashCode(this.zy_1);
  result = imul_0(result, 31) + getStringHashCode(this.az_1) | 0;
  result = imul_0(result, 31) + this.bz_1.hashCode() | 0;
  result = imul_0(result, 31) + this.cz_1 | 0;
  result = imul_0(result, 31) + this.dz_1.hashCode() | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.ez_1) | 0;
  return result;
};
protoOf(PieceRule).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PieceRule))
    return false;
  if (!(this.zy_1 === other.zy_1))
    return false;
  if (!(this.az_1 === other.az_1))
    return false;
  if (!this.bz_1.equals(other.bz_1))
    return false;
  if (!(this.cz_1 === other.cz_1))
    return false;
  if (!this.dz_1.equals(other.dz_1))
    return false;
  if (!(this.ez_1 === other.ez_1))
    return false;
  return true;
};
function Companion_21() {
}
var Companion_instance_21;
function Companion_getInstance_21() {
  return Companion_instance_21;
}
function $serializer_2() {
  $serializer_instance_2 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.GlassRule', this, 4);
  tmp0_serialDesc.wh('name', false);
  tmp0_serialDesc.wh('width', false);
  tmp0_serialDesc.wh('height', false);
  tmp0_serialDesc.wh('quantity', false);
  this.zz_1 = tmp0_serialDesc;
}
protoOf($serializer_2).pg = function () {
  return this.zz_1;
};
protoOf($serializer_2).xh = function () {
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
  this.kz_1 = name;
  this.lz_1 = width;
  this.mz_1 = height;
  this.nz_1 = quantity;
}
protoOf(GlassRule).toString = function () {
  return 'GlassRule(name=' + this.kz_1 + ', width=' + this.lz_1.toString() + ', height=' + this.mz_1.toString() + ', quantity=' + this.nz_1 + ')';
};
protoOf(GlassRule).hashCode = function () {
  var result = getStringHashCode(this.kz_1);
  result = imul_0(result, 31) + this.lz_1.hashCode() | 0;
  result = imul_0(result, 31) + this.mz_1.hashCode() | 0;
  result = imul_0(result, 31) + this.nz_1 | 0;
  return result;
};
protoOf(GlassRule).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof GlassRule))
    return false;
  if (!(this.kz_1 === other.kz_1))
    return false;
  if (!this.lz_1.equals(other.lz_1))
    return false;
  if (!this.mz_1.equals(other.mz_1))
    return false;
  if (!(this.nz_1 === other.nz_1))
    return false;
  return true;
};
function _get_$cachedSerializer__te6jhj_0($this) {
  return $this.a10_1.b1();
}
function AccessoryUnit$Companion$_anonymous__m6ctif() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.AccessoryUnit', values_4());
}
var AccessoryUnit_PIECE_instance;
var AccessoryUnit_METER_instance;
function values_4() {
  return [AccessoryUnit_PIECE_getInstance(), AccessoryUnit_METER_getInstance()];
}
function Companion_22() {
  Companion_instance_22 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.a10_1 = lazy(tmp_0, AccessoryUnit$Companion$_anonymous__m6ctif);
}
protoOf(Companion_22).vz = function () {
  return _get_$cachedSerializer__te6jhj_0(this);
};
var Companion_instance_22;
function Companion_getInstance_22() {
  AccessoryUnit_initEntries();
  if (Companion_instance_22 == null)
    new Companion_22();
  return Companion_instance_22;
}
var AccessoryUnit_entriesInitialized;
function AccessoryUnit_initEntries() {
  if (AccessoryUnit_entriesInitialized)
    return Unit_instance;
  AccessoryUnit_entriesInitialized = true;
  AccessoryUnit_PIECE_instance = new AccessoryUnit('PIECE', 0);
  AccessoryUnit_METER_instance = new AccessoryUnit('METER', 1);
  Companion_getInstance_22();
}
function AccessoryUnit(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function AccessoryRule$Companion$$childSerializers$_anonymous__7jetks() {
  return Companion_getInstance_22().vz();
}
function Companion_23() {
  Companion_instance_23 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.b10_1 = [null, lazy(tmp_0, AccessoryRule$Companion$$childSerializers$_anonymous__7jetks), null];
}
var Companion_instance_23;
function Companion_getInstance_23() {
  if (Companion_instance_23 == null)
    new Companion_23();
  return Companion_instance_23;
}
function $serializer_3() {
  $serializer_instance_3 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.AccessoryRule', this, 3);
  tmp0_serialDesc.wh('name', false);
  tmp0_serialDesc.wh('unit', false);
  tmp0_serialDesc.wh('amount', false);
  this.c10_1 = tmp0_serialDesc;
}
protoOf($serializer_3).pg = function () {
  return this.c10_1;
};
protoOf($serializer_3).xh = function () {
  var tmp0_cached = Companion_getInstance_23().b10_1;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), tmp0_cached[1].b1(), $serializer_getInstance()];
};
var $serializer_instance_3;
function $serializer_getInstance_3() {
  if ($serializer_instance_3 == null)
    new $serializer_3();
  return $serializer_instance_3;
}
function AccessoryRule(name, unit, amount) {
  Companion_getInstance_23();
  this.oz_1 = name;
  this.pz_1 = unit;
  this.qz_1 = amount;
}
protoOf(AccessoryRule).toString = function () {
  return 'AccessoryRule(name=' + this.oz_1 + ', unit=' + this.pz_1.toString() + ', amount=' + this.qz_1.toString() + ')';
};
protoOf(AccessoryRule).hashCode = function () {
  var result = getStringHashCode(this.oz_1);
  result = imul_0(result, 31) + this.pz_1.hashCode() | 0;
  result = imul_0(result, 31) + this.qz_1.hashCode() | 0;
  return result;
};
protoOf(AccessoryRule).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof AccessoryRule))
    return false;
  if (!(this.oz_1 === other.oz_1))
    return false;
  if (!this.pz_1.equals(other.pz_1))
    return false;
  if (!this.qz_1.equals(other.qz_1))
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
function Companion_24() {
  Companion_instance_24 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  var tmp_1 = lazy(tmp_0, WindowType$Companion$$childSerializers$_anonymous__ow0na8);
  var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  var tmp_3 = lazy(tmp_2, WindowType$Companion$$childSerializers$_anonymous__ow0na8_0);
  var tmp_4 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.d10_1 = [null, null, tmp_1, tmp_3, lazy(tmp_4, WindowType$Companion$$childSerializers$_anonymous__ow0na8_1), null, null, null, null];
}
var Companion_instance_24;
function Companion_getInstance_24() {
  if (Companion_instance_24 == null)
    new Companion_24();
  return Companion_instance_24;
}
function $serializer_4() {
  $serializer_instance_4 = this;
  var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.zeroxstudio.frame.core.WindowType', this, 9);
  tmp0_serialDesc.wh('id', false);
  tmp0_serialDesc.wh('name', false);
  tmp0_serialDesc.wh('pieces', false);
  tmp0_serialDesc.wh('glass', true);
  tmp0_serialDesc.wh('accessories', true);
  tmp0_serialDesc.wh('minWidth', true);
  tmp0_serialDesc.wh('minHeight', true);
  tmp0_serialDesc.wh('maxWidth', true);
  tmp0_serialDesc.wh('maxHeight', true);
  this.e10_1 = tmp0_serialDesc;
}
protoOf($serializer_4).pg = function () {
  return this.e10_1;
};
protoOf($serializer_4).xh = function () {
  var tmp0_cached = Companion_getInstance_24().d10_1;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return [StringSerializer_getInstance(), StringSerializer_getInstance(), tmp0_cached[2].b1(), tmp0_cached[3].b1(), tmp0_cached[4].b1(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance(), DoubleSerializer_getInstance()];
};
var $serializer_instance_4;
function $serializer_getInstance_4() {
  if ($serializer_instance_4 == null)
    new $serializer_4();
  return $serializer_instance_4;
}
function WindowType(id, name, pieces, glass, accessories, minWidth, minHeight, maxWidth, maxHeight) {
  Companion_getInstance_24();
  glass = glass === VOID ? emptyList() : glass;
  accessories = accessories === VOID ? emptyList() : accessories;
  minWidth = minWidth === VOID ? 300.0 : minWidth;
  minHeight = minHeight === VOID ? 300.0 : minHeight;
  maxWidth = maxWidth === VOID ? 6000.0 : maxWidth;
  maxHeight = maxHeight === VOID ? 3500.0 : maxHeight;
  this.bo_1 = id;
  this.co_1 = name;
  this.do_1 = pieces;
  this.eo_1 = glass;
  this.fo_1 = accessories;
  this.go_1 = minWidth;
  this.ho_1 = minHeight;
  this.io_1 = maxWidth;
  this.jo_1 = maxHeight;
}
protoOf(WindowType).toString = function () {
  return 'WindowType(id=' + this.bo_1 + ', name=' + this.co_1 + ', pieces=' + toString_1(this.do_1) + ', glass=' + toString_1(this.eo_1) + ', accessories=' + toString_1(this.fo_1) + ', minWidth=' + this.go_1 + ', minHeight=' + this.ho_1 + ', maxWidth=' + this.io_1 + ', maxHeight=' + this.jo_1 + ')';
};
protoOf(WindowType).hashCode = function () {
  var result = getStringHashCode(this.bo_1);
  result = imul_0(result, 31) + getStringHashCode(this.co_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.do_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.eo_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.fo_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.go_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ho_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.io_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.jo_1) | 0;
  return result;
};
protoOf(WindowType).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof WindowType))
    return false;
  if (!(this.bo_1 === other.bo_1))
    return false;
  if (!(this.co_1 === other.co_1))
    return false;
  if (!equals(this.do_1, other.do_1))
    return false;
  if (!equals(this.eo_1, other.eo_1))
    return false;
  if (!equals(this.fo_1, other.fo_1))
    return false;
  if (!equals(this.go_1, other.go_1))
    return false;
  if (!equals(this.ho_1, other.ho_1))
    return false;
  if (!equals(this.io_1, other.io_1))
    return false;
  if (!equals(this.jo_1, other.jo_1))
    return false;
  return true;
};
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2() {
  return Companion_getInstance_27().vz();
}
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_0() {
  return new ArrayListSerializer($serializer_getInstance_0());
}
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_1() {
  return new ArrayListSerializer($serializer_getInstance_4());
}
function FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_2() {
  return new ArrayListSerializer(Companion_getInstance_26().vz());
}
function Companion_25() {
  Companion_instance_25 = this;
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
  tmp.h10_1 = [null, null, tmp_1, tmp_3, tmp_5, null, null, null, lazy(tmp_6, FrameSystem$Companion$$childSerializers$_anonymous__1fxhf2_2), null, null];
}
var Companion_instance_25;
function Companion_getInstance_25() {
  if (Companion_instance_25 == null)
    new Companion_25();
  return Companion_instance_25;
}
function FrameSystem(id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap) {
  Companion_getInstance_25();
  source = source === VOID ? '' : source;
  sourceDate = sourceDate === VOID ? '' : sourceDate;
  verified = verified === VOID ? false : verified;
  cautions = cautions === VOID ? emptyList() : cautions;
  weldPerEnd = weldPerEnd === VOID ? 0.0 : weldPerEnd;
  installGap = installGap === VOID ? 0.0 : installGap;
  this.ln_1 = id;
  this.mn_1 = name;
  this.nn_1 = material;
  this.on_1 = profiles;
  this.pn_1 = types;
  this.qn_1 = source;
  this.rn_1 = sourceDate;
  this.sn_1 = verified;
  this.tn_1 = cautions;
  this.un_1 = weldPerEnd;
  this.vn_1 = installGap;
}
protoOf(FrameSystem).fz = function (key) {
  var tmp0 = this.on_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.wn_1 === key) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
};
protoOf(FrameSystem).yy = function (id) {
  var tmp0 = this.pn_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.bo_1 === id) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
};
protoOf(FrameSystem).i10 = function (id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap) {
  return new FrameSystem(id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap);
};
protoOf(FrameSystem).ko = function (id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap, $super) {
  id = id === VOID ? this.ln_1 : id;
  name = name === VOID ? this.mn_1 : name;
  material = material === VOID ? this.nn_1 : material;
  profiles = profiles === VOID ? this.on_1 : profiles;
  types = types === VOID ? this.pn_1 : types;
  source = source === VOID ? this.qn_1 : source;
  sourceDate = sourceDate === VOID ? this.rn_1 : sourceDate;
  verified = verified === VOID ? this.sn_1 : verified;
  cautions = cautions === VOID ? this.tn_1 : cautions;
  weldPerEnd = weldPerEnd === VOID ? this.un_1 : weldPerEnd;
  installGap = installGap === VOID ? this.vn_1 : installGap;
  return $super === VOID ? this.i10(id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap) : $super.i10.call(this, id, name, material, profiles, types, source, sourceDate, verified, cautions, weldPerEnd, installGap);
};
protoOf(FrameSystem).toString = function () {
  return 'FrameSystem(id=' + this.ln_1 + ', name=' + this.mn_1 + ', material=' + this.nn_1.toString() + ', profiles=' + toString_1(this.on_1) + ', types=' + toString_1(this.pn_1) + ', source=' + this.qn_1 + ', sourceDate=' + this.rn_1 + ', verified=' + this.sn_1 + ', cautions=' + toString_1(this.tn_1) + ', weldPerEnd=' + this.un_1 + ', installGap=' + this.vn_1 + ')';
};
protoOf(FrameSystem).hashCode = function () {
  var result = getStringHashCode(this.ln_1);
  result = imul_0(result, 31) + getStringHashCode(this.mn_1) | 0;
  result = imul_0(result, 31) + this.nn_1.hashCode() | 0;
  result = imul_0(result, 31) + hashCode_0(this.on_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.pn_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.qn_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.rn_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.sn_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.tn_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.un_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.vn_1) | 0;
  return result;
};
protoOf(FrameSystem).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof FrameSystem))
    return false;
  if (!(this.ln_1 === other.ln_1))
    return false;
  if (!(this.mn_1 === other.mn_1))
    return false;
  if (!this.nn_1.equals(other.nn_1))
    return false;
  if (!equals(this.on_1, other.on_1))
    return false;
  if (!equals(this.pn_1, other.pn_1))
    return false;
  if (!(this.qn_1 === other.qn_1))
    return false;
  if (!(this.rn_1 === other.rn_1))
    return false;
  if (!(this.sn_1 === other.sn_1))
    return false;
  if (!equals(this.tn_1, other.tn_1))
    return false;
  if (!equals(this.un_1, other.un_1))
    return false;
  if (!equals(this.vn_1, other.vn_1))
    return false;
  return true;
};
function _get_$cachedSerializer__te6jhj_1($this) {
  return $this.g10_1.b1();
}
function Caution$Companion$_anonymous__kmwin0() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.Caution', values_5());
}
var Caution_WIND_LOAD_LIMIT_instance;
var Caution_MAX_SIZE_FROM_DIAGRAM_instance;
var Caution_WELD_ALLOWANCE_VARIES_instance;
var Caution_INSTALL_GAP_ASSUMED_instance;
var Caution_BAR_LENGTH_ASSUMED_instance;
var Caution_FOILED_END_TRIM_instance;
var Caution_CUT_ANGLE_ASSUMED_instance;
var Caution_INCOMPLETE_PIECES_instance;
function values_5() {
  return [Caution_WIND_LOAD_LIMIT_getInstance(), Caution_MAX_SIZE_FROM_DIAGRAM_getInstance(), Caution_WELD_ALLOWANCE_VARIES_getInstance(), Caution_INSTALL_GAP_ASSUMED_getInstance(), Caution_BAR_LENGTH_ASSUMED_getInstance(), Caution_FOILED_END_TRIM_getInstance(), Caution_CUT_ANGLE_ASSUMED_getInstance(), Caution_INCOMPLETE_PIECES_getInstance()];
}
function Companion_26() {
  Companion_instance_26 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.g10_1 = lazy(tmp_0, Caution$Companion$_anonymous__kmwin0);
}
protoOf(Companion_26).vz = function () {
  return _get_$cachedSerializer__te6jhj_1(this);
};
var Companion_instance_26;
function Companion_getInstance_26() {
  Caution_initEntries();
  if (Companion_instance_26 == null)
    new Companion_26();
  return Companion_instance_26;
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
  Companion_getInstance_26();
}
function Caution(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function _get_$cachedSerializer__te6jhj_2($this) {
  return $this.f10_1.b1();
}
function Material$Companion$_anonymous__hqrsyg() {
  return createSimpleEnumSerializer('com.zeroxstudio.frame.core.Material', values_6());
}
var Material_ALUMINIUM_instance;
var Material_PVC_instance;
function values_6() {
  return [Material_ALUMINIUM_getInstance(), Material_PVC_getInstance()];
}
function Companion_27() {
  Companion_instance_27 = this;
  var tmp = this;
  var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
  tmp.f10_1 = lazy(tmp_0, Material$Companion$_anonymous__hqrsyg);
}
protoOf(Companion_27).vz = function () {
  return _get_$cachedSerializer__te6jhj_2(this);
};
var Companion_instance_27;
function Companion_getInstance_27() {
  Material_initEntries();
  if (Companion_instance_27 == null)
    new Companion_27();
  return Companion_instance_27;
}
var Material_entriesInitialized;
function Material_initEntries() {
  if (Material_entriesInitialized)
    return Unit_instance;
  Material_entriesInitialized = true;
  Material_ALUMINIUM_instance = new Material('ALUMINIUM', 0);
  Material_PVC_instance = new Material('PVC', 1);
  Companion_getInstance_27();
}
function Material(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_28() {
}
var Companion_instance_28;
function Companion_getInstance_28() {
  return Companion_instance_28;
}
function Opening(id, label, width, height, quantity, typeId) {
  quantity = quantity === VOID ? 1 : quantity;
  this.lo_1 = id;
  this.mo_1 = label;
  this.no_1 = width;
  this.oo_1 = height;
  this.po_1 = quantity;
  this.qo_1 = typeId;
}
protoOf(Opening).toString = function () {
  return 'Opening(id=' + this.lo_1 + ', label=' + this.mo_1 + ', width=' + this.no_1 + ', height=' + this.oo_1 + ', quantity=' + this.po_1 + ', typeId=' + this.qo_1 + ')';
};
protoOf(Opening).hashCode = function () {
  var result = getStringHashCode(this.lo_1);
  result = imul_0(result, 31) + getStringHashCode(this.mo_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.no_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.oo_1) | 0;
  result = imul_0(result, 31) + this.po_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.qo_1) | 0;
  return result;
};
protoOf(Opening).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Opening))
    return false;
  if (!(this.lo_1 === other.lo_1))
    return false;
  if (!(this.mo_1 === other.mo_1))
    return false;
  if (!equals(this.no_1, other.no_1))
    return false;
  if (!equals(this.oo_1, other.oo_1))
    return false;
  if (!(this.po_1 === other.po_1))
    return false;
  if (!(this.qo_1 === other.qo_1))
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
  return new Formula_0(factor, VOID, plus);
}
function h($this, factor, plus) {
  factor = factor === VOID ? 1.0 : factor;
  plus = plus === VOID ? 0.0 : plus;
  return new Formula_0(VOID, factor, plus);
}
function k_0($this, value) {
  return Companion_instance_17.sz(value);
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
  var tmp2_accessories = listOf_0([meters(this, 'Vinil cu\xF1a', new Formula_0(2.0, 4.0)), meters(this, 'Felpa', new Formula_0(4.0, 6.0)), pcs(this, 'Empaque de hermeticidad', 4.0), pcs(this, 'Carretilla ajustable de baleros', 4.0), pcs(this, 'Broche mini 160 mm', 2.0), pcs(this, 'Flecha', 2.0), pcs(this, 'Contra', 2.0), pcs(this, 'Cortaviento', 2.0), pcs(this, 'Tapa dren con v\xE1lvula', 2.0), pcs(this, 'Tap\xF3n desag\xFCe', 1.0), pcs(this, 'Tapa traslape', 4.0), pcs(this, 'Calza de silic\xF3n', 4.0), pcs(this, 'Pija #8 \xD7 1"', 17.0), pcs(this, 'Pija #8 \xD7 1/2"', 4.0)]);
  var tmp6_types = listOf(new WindowType('slide2', 'Corrediza 2 hojas (XO/XX)', tmp0_pieces, tmp1_glass, tmp2_accessories, 804.0, 466.0, 1604.0, 1866.0));
  tmp.dn_1 = new FrameSystem('mx-s50', 'Corrediza Serie 50 (Cuprum uyumlu)', tmp3_material, tmp5_profiles, tmp6_types, 'Cuprum, Corrediza Serie 50 teknik katalog \u2013 Tabla de descuentos XO/XX', '2020-10', true, tmp4_cautions);
  var tmp_0 = this;
  var tmp2_material = Material_ALUMINIUM_getInstance();
  var tmp3_cautions = listOf(Caution_WIND_LOAD_LIMIT_getInstance());
  var tmp4_profiles = listOf_0([new Profile('jamba', 'Jamba', 6100.0), new Profile('riel', 'Riel-cabezal', 6100.0), new Profile('zoclo', 'Cabezal-zoclo', 6100.0), new Profile('cerco', 'Cerco', 5000.0), new Profile('traslape', 'Traslape', 6100.0)]);
  var tmp0_pieces_0 = listOf_0([new PieceRule('Riel-cabezal', 'riel', w(this, VOID, -26.0), 2), new PieceRule('Jamba', 'jamba', h(this), 2), new PieceRule('Cerco', 'cerco', h(this, VOID, -66.0), 2), new PieceRule('Cabezal-zoclo', 'zoclo', w(this, 0.5), 4), new PieceRule('Traslape', 'traslape', h(this, VOID, -66.0), 2)]);
  var tmp1_glass_0 = listOf(new GlassRule('Vidrio', w(this, 0.5, -104.0), h(this, VOID, -191.0), 2));
  var tmp5_types = listOf(new WindowType('slide2', 'Corrediza 2 hojas (XX)', tmp0_pieces_0, tmp1_glass_0, VOID, 1000.0, 666.0, 2400.0, 1866.0));
  tmp_0.en_1 = new FrameSystem('mx-s70', 'Corrediza Serie 70 (Cuprum uyumlu)', tmp2_material, tmp4_profiles, tmp5_types, 'Cuprum, Corrediza Serie 70 teknik katalog \u2013 Tabla de descuentos XX', '2020-10', true, tmp3_cautions);
  this.fn_1 = listOf_0([Caution_INCOMPLETE_PIECES_getInstance(), Caution_CUT_ANGLE_ASSUMED_getInstance(), Caution_BAR_LENGTH_ASSUMED_getInstance()]);
  var tmp_1 = this;
  var tmp0_material = Material_ALUMINIUM_getInstance();
  var tmp1_cautions = this.fn_1;
  var tmp2_profiles = listOf_0([new Profile('frame', '\u062D\u0644\u0642', 6000.0), new Profile('sash', '\u0636\u0644\u0641\u0629', 6000.0)]);
  var tmp3_types = listOf_0([egyptSliding(this, 'slide2', '2 \u0636\u0644\u0641\u0629', 2, w(this, 0.5, -3.0), h(this, VOID, -84.0), w(this, 0.5, -147.5), h(this, VOID, -228.0)), egyptSliding(this, 'slide3', '3 \u0636\u0644\u0641\u0629', 3, w(this, 1.0 / 3, 70.0 / 3), h(this, VOID, -84.0), w(this, 1.0 / 3, -362.0 / 3), h(this, VOID, -228.0)), egyptSliding(this, 'slide4', '4 \u0636\u0644\u0641\u0629', 4, w(this, 0.25, 15.0), h(this, VOID, -84.0), w(this, 0.25, -129.0), h(this, VOID, -228.0))]);
  tmp_1.gn_1 = new FrameSystem('eg-jumbo', 'Jumbo \u0633\u062D\u0627\u0628 (Alumetal)', tmp0_material, tmp2_profiles, tmp3_types, 'alumital.org \u2013 \u062A\u062E\u0635\u064A\u0645\u0627\u062A \u0642\u0637\u0627\u0639 \u0627\u0644\u0648\u0645\u064A\u062A\u0627\u0644 \u062C\u0627\u0645\u0628\u0648 \u0648\u062A\u0627\u0646\u062C\u0648', '2017-12-12', false, tmp1_cautions);
  var tmp_2 = this;
  var tmp0_material_0 = Material_ALUMINIUM_getInstance();
  var tmp1_cautions_0 = this.fn_1;
  var tmp2_profiles_0 = listOf_0([new Profile('frame', '\u062D\u0644\u0642', 6000.0), new Profile('sash', '\u0636\u0644\u0641\u0629', 6000.0)]);
  var tmp3_types_0 = listOf_0([egyptSliding(this, 'slide2', '2 \u0636\u0644\u0641\u0629', 2, w(this, 0.5), h(this, VOID, -66.0), w(this, 0.5, -110.0), h(this, VOID, -176.0)), egyptSliding(this, 'slide4', '4 \u0636\u0644\u0641\u0629', 4, w(this, 0.25, 17.5), h(this, VOID, -66.0), w(this, 0.25, 17.5 - 110.0), h(this, VOID, -176.0))]);
  tmp_2.hn_1 = new FrameSystem('eg-ps', 'PS \u0635\u063A\u064A\u0631 \u0633\u062D\u0627\u0628 (Alumetal)', tmp0_material_0, tmp2_profiles_0, tmp3_types_0, 'sadikmosass2.blogspot.com \u2013 \u062A\u062E\u0635\u064A\u0645\u0627\u062A \u0627\u0644\u0627\u0644\u0648\u0645\u064A\u062A\u0627\u0644', '', false, tmp1_cautions_0);
  this.in_1 = listOf_0([new Profile('frame', 'Kasa 6201', 6000.0), new Profile('sash', 'Kanat 6211', 6000.0), new Profile('mullion', 'Orta kay\u0131t 6221.1', 6000.0), new Profile('bead', 'Cam \xE7\u0131tas\u0131', 6000.0), new Profile('steel', 'Takviye sac\u0131 V026/V046', 6000.0), new Profile('steelFrameT', 'Kasa sac\u0131 V025/V045 (orta kay\u0131tl\u0131)', 6000.0), new Profile('steelMullion', 'Orta kay\u0131t sac\u0131 V128', 6000.0)]);
  var tmp_3 = this;
  var tmp6_material = Material_PVC_getInstance();
  var tmp7_cautions = listOf_0([Caution_MAX_SIZE_FROM_DIAGRAM_getInstance(), Caution_WELD_ALLOWANCE_VARIES_getInstance(), Caution_INSTALL_GAP_ASSUMED_getInstance(), Caution_BAR_LENGTH_ASSUMED_getInstance(), Caution_FOILED_END_TRIM_getInstance()]);
  var tmp8_profiles = this.in_1;
  var tmp0_pieces_1 = plus(pvcFramePieces(this, 'steel'), listOf_0([new PieceRule('Kanat yatay', 'sash', w(this, VOID, -80.0), 2, Cut_MITER_getInstance(), true), new PieceRule('Kanat dikey', 'sash', h(this, VOID, -80.0), 2, Cut_MITER_getInstance(), true), new PieceRule('Kanat sac\u0131 yatay', 'steel', w(this, VOID, -202.0), 2), new PieceRule('Kanat sac\u0131 dikey', 'steel', h(this, VOID, -202.0), 2), new PieceRule('Cam \xE7\u0131tas\u0131 yatay', 'bead', w(this, VOID, -196.0), 2, Cut_MITER_getInstance()), new PieceRule('Cam \xE7\u0131tas\u0131 dikey', 'bead', h(this, VOID, -196.0), 2, Cut_MITER_getInstance())]));
  var tmp1_glass_1 = listOf(new GlassRule('Cam', w(this, VOID, -204.0), h(this, VOID, -204.0), 1));
  var tmp2_accessories_0 = listOf(pcs(this, 'Mente\u015Fe', 2.0));
  var tmp_4 = new WindowType('casement1', 'Tek kanat a\xE7\u0131l\u0131r', tmp0_pieces_1, tmp1_glass_1, tmp2_accessories_0, 580.0, 580.0);
  var tmp3_pieces = plus(pvcFramePieces(this, 'steelFrameT'), listOf_0([new PieceRule('Orta kay\u0131t', 'mullion', h(this, VOID, -88.0), 1), new PieceRule('Orta kay\u0131t sac\u0131', 'steelMullion', h(this, VOID, -116.0), 1), new PieceRule('Kanat yatay', 'sash', w(this, 0.5, -53.0), 4, Cut_MITER_getInstance(), true), new PieceRule('Kanat dikey', 'sash', h(this, VOID, -80.0), 4, Cut_MITER_getInstance(), true), new PieceRule('Kanat sac\u0131 yatay', 'steel', w(this, 0.5, -175.0), 4), new PieceRule('Kanat sac\u0131 dikey', 'steel', h(this, VOID, -202.0), 4), new PieceRule('Cam \xE7\u0131tas\u0131 yatay', 'bead', w(this, 0.5, -169.0), 4, Cut_MITER_getInstance()), new PieceRule('Cam \xE7\u0131tas\u0131 dikey', 'bead', h(this, VOID, -196.0), 4, Cut_MITER_getInstance())]));
  var tmp4_glass = listOf(new GlassRule('Cam', w(this, 0.5, -177.0), h(this, VOID, -204.0), 2));
  var tmp5_accessories = listOf(pcs(this, 'Mente\u015Fe', 4.0));
  var tmp9_types = listOf_0([tmp_4, new WindowType('casement2', '\xC7ift kanat + orta kay\u0131t', tmp3_pieces, tmp4_glass, tmp5_accessories, 1106.0, 580.0)]);
  tmp_3.jn_1 = new FrameSystem('pvc-k88', 'PVC 76 mm (K\xF6mmerling 88plus uyumlu)', tmp6_material, tmp8_profiles, tmp9_types, 'K\xF6mmerling 88plus, Profilkombinationen \u2013 Abzugsma\xDFe, Register 3.1', '2009-04', true, tmp7_cautions, 3.0, 20.0);
  this.kn_1 = listOf_0([this.dn_1, this.en_1, this.gn_1, this.hn_1, this.jn_1]);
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
  this.j10_1 = breakagePercent;
  this.k10_1 = perBox;
  this.l10_1 = m2PerBox;
  this.m10_1 = adhesiveKgPerM2;
  this.n10_1 = thickness;
  this.o10_1 = groutDensity;
  this.p10_1 = pricePerTile;
  this.q10_1 = pricePerM2;
  this.r10_1 = reuseOffcuts;
}
protoOf(Materials).toString = function () {
  return 'Materials(breakagePercent=' + this.j10_1 + ', perBox=' + this.k10_1 + ', m2PerBox=' + this.l10_1 + ', adhesiveKgPerM2=' + this.m10_1 + ', thickness=' + this.n10_1 + ', groutDensity=' + this.o10_1 + ', pricePerTile=' + this.p10_1 + ', pricePerM2=' + this.q10_1 + ', reuseOffcuts=' + this.r10_1 + ')';
};
protoOf(Materials).hashCode = function () {
  var result = getNumberHashCode(this.j10_1);
  result = imul_0(result, 31) + (this.k10_1 == null ? 0 : this.k10_1) | 0;
  result = imul_0(result, 31) + (this.l10_1 == null ? 0 : getNumberHashCode(this.l10_1)) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.m10_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.n10_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.o10_1) | 0;
  result = imul_0(result, 31) + (this.p10_1 == null ? 0 : getNumberHashCode(this.p10_1)) | 0;
  result = imul_0(result, 31) + (this.q10_1 == null ? 0 : getNumberHashCode(this.q10_1)) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.r10_1) | 0;
  return result;
};
protoOf(Materials).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Materials))
    return false;
  if (!equals(this.j10_1, other.j10_1))
    return false;
  if (!(this.k10_1 == other.k10_1))
    return false;
  if (!equals(this.l10_1, other.l10_1))
    return false;
  if (!equals(this.m10_1, other.m10_1))
    return false;
  if (!equals(this.n10_1, other.n10_1))
    return false;
  if (!equals(this.o10_1, other.o10_1))
    return false;
  if (!equals(this.p10_1, other.p10_1))
    return false;
  if (!equals(this.q10_1, other.q10_1))
    return false;
  if (!(this.r10_1 === other.r10_1))
    return false;
  return true;
};
function CutGroup(length, width, count, notched) {
  this.vm_1 = length;
  this.wm_1 = width;
  this.xm_1 = count;
  this.ym_1 = notched;
}
protoOf(CutGroup).toString = function () {
  return 'CutGroup(length=' + this.vm_1 + ', width=' + this.wm_1 + ', count=' + this.xm_1 + ', notched=' + this.ym_1 + ')';
};
protoOf(CutGroup).hashCode = function () {
  var result = this.vm_1;
  result = imul_0(result, 31) + this.wm_1 | 0;
  result = imul_0(result, 31) + this.xm_1 | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.ym_1) | 0;
  return result;
};
protoOf(CutGroup).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CutGroup))
    return false;
  if (!(this.vm_1 === other.vm_1))
    return false;
  if (!(this.wm_1 === other.wm_1))
    return false;
  if (!(this.xm_1 === other.xm_1))
    return false;
  if (!(this.ym_1 === other.ym_1))
    return false;
  return true;
};
function Estimate(areaM2, fullTiles, cutTiles, tilesForCuts, tilesNeeded, tilesToBuy, boxes, adhesiveKg, groutKg, cost, cutList) {
  this.cm_1 = areaM2;
  this.dm_1 = fullTiles;
  this.em_1 = cutTiles;
  this.fm_1 = tilesForCuts;
  this.gm_1 = tilesNeeded;
  this.hm_1 = tilesToBuy;
  this.im_1 = boxes;
  this.jm_1 = adhesiveKg;
  this.km_1 = groutKg;
  this.lm_1 = cost;
  this.mm_1 = cutList;
}
protoOf(Estimate).toString = function () {
  return 'Estimate(areaM2=' + this.cm_1 + ', fullTiles=' + this.dm_1 + ', cutTiles=' + this.em_1 + ', tilesForCuts=' + this.fm_1 + ', tilesNeeded=' + this.gm_1 + ', tilesToBuy=' + this.hm_1 + ', boxes=' + this.im_1 + ', adhesiveKg=' + this.jm_1 + ', groutKg=' + this.km_1 + ', cost=' + this.lm_1 + ', cutList=' + toString_1(this.mm_1) + ')';
};
protoOf(Estimate).hashCode = function () {
  var result = getNumberHashCode(this.cm_1);
  result = imul_0(result, 31) + this.dm_1 | 0;
  result = imul_0(result, 31) + this.em_1 | 0;
  result = imul_0(result, 31) + this.fm_1 | 0;
  result = imul_0(result, 31) + this.gm_1 | 0;
  result = imul_0(result, 31) + this.hm_1 | 0;
  result = imul_0(result, 31) + (this.im_1 == null ? 0 : this.im_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.jm_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.km_1) | 0;
  result = imul_0(result, 31) + (this.lm_1 == null ? 0 : getNumberHashCode(this.lm_1)) | 0;
  result = imul_0(result, 31) + hashCode_0(this.mm_1) | 0;
  return result;
};
protoOf(Estimate).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Estimate))
    return false;
  if (!equals(this.cm_1, other.cm_1))
    return false;
  if (!(this.dm_1 === other.dm_1))
    return false;
  if (!(this.em_1 === other.em_1))
    return false;
  if (!(this.fm_1 === other.fm_1))
    return false;
  if (!(this.gm_1 === other.gm_1))
    return false;
  if (!(this.hm_1 === other.hm_1))
    return false;
  if (!(this.im_1 == other.im_1))
    return false;
  if (!equals(this.jm_1, other.jm_1))
    return false;
  if (!equals(this.km_1, other.km_1))
    return false;
  if (!equals(this.lm_1, other.lm_1))
    return false;
  if (!equals(this.mm_1, other.mm_1))
    return false;
  return true;
};
function cutList($this, cuts) {
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s = cuts.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var key = new Triple(roundToInt(element.s10().ps_1), roundToInt(element.s10().qs_1), !element.t10());
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.e1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.b3(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var list = tmp;
    list.e(element);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(destination.j());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_0 = destination.h1().g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.collections.component1' call
    var k = item.a1();
    // Inline function 'kotlin.collections.component2' call
    var v = item.b1();
    var tmp$ret$8 = new CutGroup(k.ze_1, k.af_1, v.j(), k.bf_1);
    destination_0.e(tmp$ret$8);
  }
  var tmp_0 = destination_0;
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = Estimator$cutList$lambda;
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_13(tmp_1);
  var tmp_2 = Estimator$cutList$lambda_0(this_0);
  var tmp$ret$12 = new sam$kotlin_Comparator$0_13(tmp_2);
  return sortedWith(tmp_0, tmp$ret$12);
}
function sam$kotlin_Comparator$0_12(function_0) {
  this.u10_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_12).h9 = function (a, b) {
  return this.u10_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_12).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_12).s1 = function () {
  return this.u10_1;
};
protoOf(sam$kotlin_Comparator$0_12).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sam$kotlin_Comparator$0_13(function_0) {
  this.v10_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_13).h9 = function (a, b) {
  return this.v10_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_13).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_13).s1 = function () {
  return this.v10_1;
};
protoOf(sam$kotlin_Comparator$0_13).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function Estimator$tilesForCuts$Need(w, h, simple) {
  this.w10_1 = w;
  this.x10_1 = h;
  this.y10_1 = simple;
}
protoOf(Estimator$tilesForCuts$Need).toString = function () {
  return 'Need(w=' + this.w10_1 + ', h=' + this.x10_1 + ', simple=' + this.y10_1 + ')';
};
protoOf(Estimator$tilesForCuts$Need).hashCode = function () {
  var result = getNumberHashCode(this.w10_1);
  result = imul_0(result, 31) + getNumberHashCode(this.x10_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.y10_1) | 0;
  return result;
};
protoOf(Estimator$tilesForCuts$Need).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Estimator$tilesForCuts$Need))
    return false;
  if (!equals(this.w10_1, other.w10_1))
    return false;
  if (!equals(this.x10_1, other.x10_1))
    return false;
  if (!(this.y10_1 === other.y10_1))
    return false;
  return true;
};
function Estimator$tilesForCuts$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.w10_1 * b.x10_1;
  var tmp$ret$2 = a.w10_1 * a.x10_1;
  return compareValues(tmp, tmp$ret$2);
}
function tilesForCuts$fits($tile, r, n) {
  return r.ta_1 >= n.w10_1 - 1.0E-6 && r.ua_1 >= n.x10_1 - 1.0E-6 || ($tile.c11() && r.ta_1 >= n.x10_1 - 1.0E-6 && r.ua_1 >= n.w10_1 - 1.0E-6);
}
function tilesForCuts$leftover($kerf, srcW, srcH, n) {
  var a = (srcW - n.w10_1 - $kerf) * srcH;
  var b = srcW * (srcH - n.x10_1 - $kerf);
  return a <= 0 && b <= 0 ? null : a >= b ? to(srcW - n.w10_1 - $kerf, srcH) : to(srcW, srcH - n.x10_1 - $kerf);
}
function Estimator$cutList$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.xm_1;
  var tmp$ret$2 = a.xm_1;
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
      var tmp_0 = imul_0(b.vm_1, b.wm_1);
      var tmp$ret$2 = imul_0(a.vm_1, a.wm_1);
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Estimator() {
}
protoOf(Estimator).bm = function (layout, materials) {
  var tile = layout.om_1;
  var full = layout.d11().j();
  var cuts = layout.e11();
  var forCuts = materials.r10_1 ? this.i11(cuts, tile, layout.pm_1.h11_1) : cuts.j();
  var needed = full + forCuts | 0;
  // Inline function 'kotlin.math.ceil' call
  var x = needed * (1 + materials.j10_1 / 100) - 1.0E-9;
  var tmp$ret$0 = Math.ceil(x);
  var toBuy = numberToInt(tmp$ret$0);
  var tileM2 = tile.z10_1 * tile.a11_1 / 1000000.0;
  var tmp;
  if (!(materials.k10_1 == null) && materials.k10_1 > 0) {
    // Inline function 'kotlin.math.ceil' call
    var x_0 = toBuy / materials.k10_1;
    var tmp$ret$1 = Math.ceil(x_0);
    tmp = numberToInt(tmp$ret$1);
  } else if (!(materials.l10_1 == null) && materials.l10_1 > 0) {
    // Inline function 'kotlin.math.ceil' call
    var x_1 = toBuy * tileM2 / materials.l10_1 - 1.0E-9;
    var tmp$ret$2 = Math.ceil(x_1);
    tmp = numberToInt(tmp$ret$2);
  } else {
    tmp = null;
  }
  var boxes = tmp;
  var area = layout.nm_1.j11() / 1000000.0;
  var cost = !(materials.p10_1 == null) ? materials.p10_1 * toBuy : !(materials.q10_1 == null) ? materials.q10_1 * toBuy * tileM2 : null;
  return new Estimate(area, full, cuts.j(), forCuts, needed, toBuy, boxes, area * materials.m10_1, area * this.k11(tile, materials.n10_1, materials.o10_1), cost, cutList(this, cuts));
};
protoOf(Estimator).k11 = function (tile, thickness, density) {
  return (tile.z10_1 + tile.a11_1) / (tile.z10_1 * tile.a11_1) * thickness * tile.b11_1 * density;
};
protoOf(Estimator).i11 = function (cuts, tile, kerf) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(cuts, 10));
  var _iterator__ex2g4s = cuts.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = new Estimator$tilesForCuts$Need(item.s10().ps_1, item.s10().qs_1, item.t10());
    destination.e(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = Estimator$tilesForCuts$lambda;
  var tmp$ret$4 = new sam$kotlin_Comparator$0_12(tmp);
  var needs = sortedWith(destination, tmp$ret$4);
  // Inline function 'kotlin.collections.mutableListOf' call
  var pool = ArrayList_init_$Create$();
  var newTiles = 0;
  var _iterator__ex2g4s_0 = needs.g();
  while (_iterator__ex2g4s_0.h()) {
    var n = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = withIndex_0(pool);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = tmp0.g();
    while (_iterator__ex2g4s_1.h()) {
      var element = _iterator__ex2g4s_1.i();
      if (tilesForCuts$fits(tile, element.la_1, n)) {
        destination_0.e(element);
      }
    }
    var tmp$ret$9;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = destination_0.g();
      if (!iterator.h()) {
        tmp$ret$9 = null;
        break $l$block_0;
      }
      var minElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$9 = minElem;
        break $l$block_0;
      }
      var it = minElem;
      var minValue = it.la_1.ta_1 * it.la_1.ua_1;
      do {
        var e = iterator.i();
        var v = e.la_1.ta_1 * e.la_1.ua_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.h());
      tmp$ret$9 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$9;
    var i = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ka_1;
    if (!(i == null)) {
      var src = pool.i2(i);
      var _destruct__k2r9zo = src.ta_1 >= n.w10_1 - 1.0E-6 && src.ua_1 >= n.x10_1 - 1.0E-6 ? src : to(src.ua_1, src.ta_1);
      var sw = _destruct__k2r9zo.va();
      var sh = _destruct__k2r9zo.wa();
      var tmp1_safe_receiver = tilesForCuts$leftover(kerf, sw, sh, n);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.plusAssign' call
        pool.e(tmp1_safe_receiver);
      }
    } else {
      newTiles = newTiles + 1 | 0;
      if (n.y10_1) {
        var tmp2_safe_receiver = tilesForCuts$leftover(kerf, tile.z10_1, tile.a11_1, n);
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.collections.plusAssign' call
          pool.e(tmp2_safe_receiver);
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
function Companion_29() {
  this.l11_1 = 1.0E-6;
}
var Companion_instance_29;
function Companion_getInstance_29() {
  return Companion_instance_29;
}
function Rect(x, y, w, h) {
  this.ns_1 = x;
  this.os_1 = y;
  this.ps_1 = w;
  this.qs_1 = h;
}
protoOf(Rect).m11 = function () {
  return this.ns_1 + this.ps_1;
};
protoOf(Rect).n11 = function () {
  return this.os_1 + this.qs_1;
};
protoOf(Rect).gj = function () {
  return this.ps_1 * this.qs_1;
};
protoOf(Rect).o11 = function () {
  return this.ps_1 <= 1.0E-6 || this.qs_1 <= 1.0E-6;
};
protoOf(Rect).p11 = function (o) {
  var tmp0 = this.ns_1;
  // Inline function 'kotlin.math.max' call
  var b = o.ns_1;
  var l = Math.max(tmp0, b);
  var tmp0_0 = this.os_1;
  // Inline function 'kotlin.math.max' call
  var b_0 = o.os_1;
  var t = Math.max(tmp0_0, b_0);
  var tmp0_1 = this.m11();
  // Inline function 'kotlin.math.min' call
  var b_1 = o.m11();
  var r = Math.min(tmp0_1, b_1);
  var tmp0_2 = this.n11();
  // Inline function 'kotlin.math.min' call
  var b_2 = o.n11();
  var b_3 = Math.min(tmp0_2, b_2);
  return r - l > 1.0E-6 && b_3 - t > 1.0E-6 ? new Rect(l, t, r - l, b_3 - t) : null;
};
protoOf(Rect).q11 = function (o) {
  var tmp0_elvis_lhs = this.p11(o);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return listOf(this);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var i = tmp;
  // Inline function 'kotlin.collections.filterNot' call
  var tmp0 = listOf_0([new Rect(this.ns_1, this.os_1, this.ps_1, i.os_1 - this.os_1), new Rect(this.ns_1, i.n11(), this.ps_1, this.n11() - i.n11()), new Rect(this.ns_1, i.os_1, i.ns_1 - this.ns_1, i.qs_1), new Rect(i.m11(), i.os_1, this.m11() - i.m11(), i.qs_1)]);
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!element.o11()) {
      destination.e(element);
    }
  }
  return destination;
};
protoOf(Rect).toString = function () {
  return 'Rect(x=' + this.ns_1 + ', y=' + this.os_1 + ', w=' + this.ps_1 + ', h=' + this.qs_1 + ')';
};
protoOf(Rect).hashCode = function () {
  var result = getNumberHashCode(this.ns_1);
  result = imul_0(result, 31) + getNumberHashCode(this.os_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ps_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.qs_1) | 0;
  return result;
};
protoOf(Rect).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Rect))
    return false;
  if (!equals(this.ns_1, other.ns_1))
    return false;
  if (!equals(this.os_1, other.os_1))
    return false;
  if (!equals(this.ps_1, other.ps_1))
    return false;
  if (!equals(this.qs_1, other.qs_1))
    return false;
  return true;
};
function bounds(_this__u8e3s4) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = _this__u8e3s4.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var minValue = iterator.i().ns_1;
  while (iterator.h()) {
    var v = iterator.i().ns_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a = minValue;
    minValue = Math.min(a, v);
  }
  var l = minValue;
  // Inline function 'kotlin.collections.minOf' call
  var iterator_0 = _this__u8e3s4.g();
  if (!iterator_0.h())
    throw NoSuchElementException_init_$Create$();
  var minValue_0 = iterator_0.i().os_1;
  while (iterator_0.h()) {
    var v_0 = iterator_0.i().os_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = minValue_0;
    minValue_0 = Math.min(a_0, v_0);
  }
  var t = minValue_0;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_1 = _this__u8e3s4.g();
  if (!iterator_1.h())
    throw NoSuchElementException_init_$Create$();
  var maxValue = iterator_1.i().m11();
  while (iterator_1.h()) {
    var v_1 = iterator_1.i().m11();
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_1 = maxValue;
    maxValue = Math.max(a_1, v_1);
  }
  var tmp = maxValue - l;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_2 = _this__u8e3s4.g();
  if (!iterator_2.h())
    throw NoSuchElementException_init_$Create$();
  var maxValue_0 = iterator_2.i().n11();
  while (iterator_2.h()) {
    var v_2 = iterator_2.i().n11();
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
  this.z10_1 = length;
  this.a11_1 = width;
  this.b11_1 = joint;
  // Inline function 'kotlin.require' call
  if (!(this.z10_1 > 0 && this.a11_1 > 0)) {
    var message = 'Karo \xF6l\xE7\xFCs\xFC pozitif olmal\u0131';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.b11_1 >= 0)) {
    var message_0 = 'Derz negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(Tile).r11 = function () {
  return this.z10_1 + this.b11_1;
};
protoOf(Tile).s11 = function () {
  return this.a11_1 + this.b11_1;
};
protoOf(Tile).c11 = function () {
  return this.z10_1 === this.a11_1;
};
protoOf(Tile).toString = function () {
  return 'Tile(length=' + this.z10_1 + ', width=' + this.a11_1 + ', joint=' + this.b11_1 + ')';
};
protoOf(Tile).hashCode = function () {
  var result = getNumberHashCode(this.z10_1);
  result = imul_0(result, 31) + getNumberHashCode(this.a11_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.b11_1) | 0;
  return result;
};
protoOf(Tile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tile))
    return false;
  if (!equals(this.z10_1, other.z10_1))
    return false;
  if (!equals(this.a11_1, other.a11_1))
    return false;
  if (!equals(this.b11_1, other.b11_1))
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
  this.v11_1 = shift;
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
function Companion_30() {
}
protoOf(Companion_30).w11 = function (width, height, openings) {
  return new Surface(listOf(new Rect(0.0, 0.0, width, height)), openings);
};
protoOf(Companion_30).vl = function (width, height, openings, $super) {
  openings = openings === VOID ? emptyList() : openings;
  return $super === VOID ? this.w11(width, height, openings) : $super.w11.call(this, width, height, openings);
};
protoOf(Companion_30).x11 = function (width, height, notchW, notchH, openings) {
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
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!element.o11()) {
      destination.e(element);
    }
  }
  return new Surface(destination, openings);
};
protoOf(Companion_30).wl = function (width, height, notchW, notchH, openings, $super) {
  openings = openings === VOID ? emptyList() : openings;
  return $super === VOID ? this.x11(width, height, notchW, notchH, openings) : $super.x11.call(this, width, height, notchW, notchH, openings);
};
var Companion_instance_30;
function Companion_getInstance_30() {
  return Companion_instance_30;
}
function Surface(areas, openings) {
  openings = openings === VOID ? emptyList() : openings;
  this.tm_1 = areas;
  this.um_1 = openings;
  // Inline function 'kotlin.collections.isNotEmpty' call
  // Inline function 'kotlin.require' call
  if (!!this.tm_1.n()) {
    var message = 'Y\xFCzey bo\u015F';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(Surface).y11 = function () {
  return bounds(this.tm_1);
};
protoOf(Surface).j11 = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.tm_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    var tmp0 = this.um_1;
    // Inline function 'kotlin.collections.fold' call
    var accumulator = listOf(element);
    var _iterator__ex2g4s_0 = tmp0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element_0 = _iterator__ex2g4s_0.i();
      // Inline function 'kotlin.collections.flatMap' call
      var tmp0_0 = accumulator;
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s_1 = tmp0_0.g();
      while (_iterator__ex2g4s_1.h()) {
        var element_1 = _iterator__ex2g4s_1.i();
        var list = element_1.q11(element_0);
        addAll(destination, list);
      }
      accumulator = destination;
    }
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var _iterator__ex2g4s_2 = accumulator.g();
    while (_iterator__ex2g4s_2.h()) {
      var element_2 = _iterator__ex2g4s_2.i();
      var tmp_0 = sum_0;
      sum_0 = tmp_0 + element_2.gj();
    }
    sum = tmp + sum_0;
  }
  return sum;
};
protoOf(Surface).toString = function () {
  return 'Surface(areas=' + toString_1(this.tm_1) + ', openings=' + toString_1(this.um_1) + ')';
};
protoOf(Surface).hashCode = function () {
  var result = hashCode_0(this.tm_1);
  result = imul_0(result, 31) + hashCode_0(this.um_1) | 0;
  return result;
};
protoOf(Surface).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Surface))
    return false;
  if (!equals(this.tm_1, other.tm_1))
    return false;
  if (!equals(this.um_1, other.um_1))
    return false;
  return true;
};
function LayoutSettings(pattern, start, kerf) {
  pattern = pattern === VOID ? Pattern_STRAIGHT_getInstance() : pattern;
  start = start === VOID ? Start_AUTO_getInstance() : start;
  kerf = kerf === VOID ? 2.0 : kerf;
  this.f11_1 = pattern;
  this.g11_1 = start;
  this.h11_1 = kerf;
}
protoOf(LayoutSettings).toString = function () {
  return 'LayoutSettings(pattern=' + this.f11_1.toString() + ', start=' + this.g11_1.toString() + ', kerf=' + this.h11_1 + ')';
};
protoOf(LayoutSettings).hashCode = function () {
  var result = this.f11_1.hashCode();
  result = imul_0(result, 31) + this.g11_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.h11_1) | 0;
  return result;
};
protoOf(LayoutSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LayoutSettings))
    return false;
  if (!this.f11_1.equals(other.f11_1))
    return false;
  if (!this.g11_1.equals(other.g11_1))
    return false;
  if (!equals(this.h11_1, other.h11_1))
    return false;
  return true;
};
function LaidTile(tile, pieces) {
  this.zm_1 = tile;
  this.an_1 = pieces;
}
protoOf(LaidTile).bn = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.an_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    sum = tmp + element.gj();
  }
  return sum >= this.zm_1.gj() - 0.001;
};
protoOf(LaidTile).s10 = function () {
  return bounds(this.an_1);
};
protoOf(LaidTile).cn = function () {
  var tmp;
  if (!this.bn()) {
    var tmp0 = this.s10().ps_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.s10().qs_1;
    tmp = Math.min(tmp0, b) < 5.0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(LaidTile).t10 = function () {
  return !this.bn() && this.an_1.j() === 1;
};
protoOf(LaidTile).toString = function () {
  return 'LaidTile(tile=' + this.zm_1.toString() + ', pieces=' + toString_1(this.an_1) + ')';
};
protoOf(LaidTile).hashCode = function () {
  var result = this.zm_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.an_1) | 0;
  return result;
};
protoOf(LaidTile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LaidTile))
    return false;
  if (!this.zm_1.equals(other.zm_1))
    return false;
  if (!equals(this.an_1, other.an_1))
    return false;
  return true;
};
function Layout(surface, tile, settings, originX, originY, tiles) {
  this.nm_1 = surface;
  this.om_1 = tile;
  this.pm_1 = settings;
  this.qm_1 = originX;
  this.rm_1 = originY;
  this.sm_1 = tiles;
}
protoOf(Layout).d11 = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.sm_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.bn()) {
      destination.e(element);
    }
  }
  return destination;
};
protoOf(Layout).e11 = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.sm_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!element.bn() && !element.cn()) {
      destination.e(element);
    }
  }
  return destination;
};
protoOf(Layout).z11 = function () {
  var tmp0 = this.e11();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.minOfOrNull' call
    var iterator = tmp0.g();
    if (!iterator.h()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var it = iterator.i();
    var tmp0_0 = it.s10().ps_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = it.s10().qs_1;
    var minValue = Math.min(tmp0_0, b);
    while (iterator.h()) {
      var it_0 = iterator.i();
      var tmp0_1 = it_0.s10().ps_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = it_0.s10().qs_1;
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
    var tmp0_2 = this.om_1.z10_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_1 = this.om_1.a11_1;
    tmp = Math.min(tmp0_2, b_1);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(Layout).a12 = function () {
  return Planner_instance.b12(this.om_1);
};
protoOf(Layout).c12 = function () {
  return this.z11() < this.a12();
};
protoOf(Layout).toString = function () {
  return 'Layout(surface=' + this.nm_1.toString() + ', tile=' + this.om_1.toString() + ', settings=' + this.pm_1.toString() + ', originX=' + this.qm_1 + ', originY=' + this.rm_1 + ', tiles=' + toString_1(this.sm_1) + ')';
};
protoOf(Layout).hashCode = function () {
  var result = this.nm_1.hashCode();
  result = imul_0(result, 31) + this.om_1.hashCode() | 0;
  result = imul_0(result, 31) + this.pm_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.qm_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.rm_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.sm_1) | 0;
  return result;
};
protoOf(Layout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Layout))
    return false;
  if (!this.nm_1.equals(other.nm_1))
    return false;
  if (!this.om_1.equals(other.om_1))
    return false;
  if (!this.pm_1.equals(other.pm_1))
    return false;
  if (!equals(this.qm_1, other.qm_1))
    return false;
  if (!equals(this.rm_1, other.rm_1))
    return false;
  if (!equals(this.sm_1, other.sm_1))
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
function shifts($this, pitch) {
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = pitch / 4000;
  var step = Math.max(0.5, b);
  // Inline function 'kotlin.math.floor' call
  var x = pitch / step;
  var tmp$ret$1 = Math.floor(x);
  // Inline function 'kotlin.collections.map' call
  var this_0 = until(0, numberToInt(tmp$ret$1));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.td_1;
  var last = this_0.ud_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$4 = item * step;
      destination.e(tmp$ret$4);
    }
     while (!(item === last));
  return destination;
}
function compareKeys($this, a, b) {
  var tmp0 = get_indices_0(a);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.td_1;
    var last = tmp0.ud_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        // Inline function 'kotlin.math.abs' call
        var x = a.o(it) - b.o(it);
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
    tmp = compareTo(a.o(tmp0_safe_receiver), b.o(tmp0_safe_receiver));
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function candidates($this, lo, len, edges, size, pitch, shifts_0, enough) {
  var centers = centered($this, lo, len, size, pitch);
  // Inline function 'kotlin.collections.map' call
  var this_0 = shifts($this, pitch);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var s = score(Planner_instance, item, edges, shifts_0, size, pitch);
    // Inline function 'kotlin.math.min' call
    var tmp$ret$3 = Math.min(s, enough);
    var tmp$ret$2 = to(item, listOf_0([tmp$ret$3, -cuts(Planner_instance, item, edges, shifts_0, size, pitch), s, -candidates$dist(centers, pitch, item)]));
    destination.e(tmp$ret$2);
  }
  var tmp = destination;
  var tmp_0 = Planner$candidates$lambda;
  var ranked = sortedWith(tmp, new sam$kotlin_Comparator$0_14(tmp_0));
  // Inline function 'kotlin.collections.mutableListOf' call
  var picked = ArrayList_init_$Create$();
  var seen = HashSet_init_$Create$();
  var _iterator__ex2g4s_0 = ranked.g();
  $l$loop: while (_iterator__ex2g4s_0.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_0.i();
    var o = _destruct__k2r9zo.va();
    var k = _destruct__k2r9zo.wa();
    var sig = to(numberToInt(-k.o(1)), roundToLong(k.o(2)));
    if (seen.e(sig)) {
      // Inline function 'kotlin.collections.plusAssign' call
      picked.e(o);
    }
    if (picked.j() >= 6)
      break $l$loop;
  }
  // Inline function 'kotlin.collections.distinctBy' call
  var this_1 = plus(plus(listOf(lo), centers), picked);
  var set = HashSet_init_$Create$();
  var list = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = this_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var e = _iterator__ex2g4s_1.i();
    var key = roundToLong(mod_0(e, pitch) * 2);
    if (set.e(key)) {
      list.e(e);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(list, 10));
  var _iterator__ex2g4s_2 = list.g();
  while (_iterator__ex2g4s_2.h()) {
    var item_0 = _iterator__ex2g4s_2.i();
    var tmp$ret$10 = to(item_0, candidates$dist(centers, pitch, item_0));
    destination_0.e(tmp$ret$10);
  }
  return destination_0;
}
function Edge(pos, after) {
  this.d12_1 = pos;
  this.e12_1 = after;
}
protoOf(Edge).toString = function () {
  return 'Edge(pos=' + this.d12_1 + ', after=' + this.e12_1 + ')';
};
protoOf(Edge).hashCode = function () {
  var result = getNumberHashCode(this.d12_1);
  result = imul_0(result, 31) + getBooleanHashCode(this.e12_1) | 0;
  return result;
};
protoOf(Edge).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Edge))
    return false;
  if (!equals(this.d12_1, other.d12_1))
    return false;
  if (!(this.e12_1 === other.e12_1))
    return false;
  return true;
};
function score($this, origin, edges, shifts, size, pitch) {
  var m = size;
  var _iterator__ex2g4s = edges.g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var _iterator__ex2g4s_0 = shifts.g();
    while (_iterator__ex2g4s_0.h()) {
      var s = _iterator__ex2g4s_0.i();
      var tmp0 = m;
      // Inline function 'kotlin.math.min' call
      var b = $this.f12(e, origin, s, size, pitch);
      m = Math.min(tmp0, b);
    }
  }
  return m;
}
function cuts($this, origin, edges, shifts, size, pitch) {
  var n = 0;
  var _iterator__ex2g4s = edges.g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var _iterator__ex2g4s_0 = shifts.g();
    while (_iterator__ex2g4s_0.h()) {
      var s = _iterator__ex2g4s_0.i();
      if ($this.f12(e, origin, s, size, pitch) < size - 1.0E-6) {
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
function origin($this, start, lo, len, edges, size, pitch, shifts_0, enough) {
  var centers = centered($this, lo, len, size, pitch);
  var tmp;
  switch (start.j1_1) {
    case 0:
      tmp = lo;
      break;
    case 1:
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.maxBy' call
        var iterator = centers.g();
        if (!iterator.h())
          throw NoSuchElementException_init_$Create$();
        var maxElem = iterator.i();
        if (!iterator.h()) {
          tmp$ret$0 = maxElem;
          break $l$block;
        }
        var it = maxElem;
        var maxValue = score(Planner_instance, it, edges, shifts_0, size, pitch);
        do {
          var e = iterator.i();
          var v = score(Planner_instance, e, edges, shifts_0, size, pitch);
          if (compareTo(maxValue, v) < 0) {
            maxElem = e;
            maxValue = v;
          }
        }
         while (iterator.h());
        tmp$ret$0 = maxElem;
      }

      tmp = tmp$ret$0;
      break;
    case 2:
      var tmp_0 = Planner$origin$lambda;
      var better = new sam$kotlin_Comparator$0_15(tmp_0);
      var best = centers.o(0);
      var bestKey = origin$key(edges, shifts_0, size, pitch, enough, centers, best);
      var _iterator__ex2g4s = shifts($this, pitch).g();
      while (_iterator__ex2g4s.h()) {
        var o = _iterator__ex2g4s.i();
        var k = origin$key(edges, shifts_0, size, pitch, enough, centers, o);
        if (better.compare(k, bestKey) > 0) {
          best = o;
          bestKey = k;
        }
      }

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
  switch (pattern.j1_1) {
    case 0:
      tmp = listOf(0.0);
      break;
    case 1:
      tmp = listOf_0([0.0, tile.r11() / 2]);
      break;
    case 2:
      tmp = listOf_0([0.0, tile.r11() / 3, 2 * tile.r11() / 3]);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function sam$kotlin_Comparator$0_14(function_0) {
  this.g12_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_14).h9 = function (a, b) {
  return this.g12_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_14).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_14).s1 = function () {
  return this.g12_1;
};
protoOf(sam$kotlin_Comparator$0_14).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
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
  return hashCode_0(this.s1());
};
function sam$kotlin_Comparator$0_15(function_0) {
  this.h12_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_15).h9 = function (a, b) {
  return this.h12_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_15).compare = function (a, b) {
  return this.h9(a, b);
};
protoOf(sam$kotlin_Comparator$0_15).s1 = function () {
  return this.h12_1;
};
protoOf(sam$kotlin_Comparator$0_15).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.s1(), other.s1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_15).hashCode = function () {
  return hashCode_0(this.s1());
};
function candidates$dist(centers, $pitch, a) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = centers.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var c = iterator.i();
  // Inline function 'kotlin.math.abs' call
  var x = mod_0(a, $pitch) - c;
  var d = Math.abs(x);
  // Inline function 'kotlin.math.min' call
  var b = $pitch - d;
  var minValue = Math.min(d, b);
  while (iterator.h()) {
    var c_0 = iterator.i();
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
  return compareKeys(Planner_instance, b.ua_1, a.ua_1);
}
function edges$lo($vertical, r) {
  return $vertical ? r.ns_1 : r.os_1;
}
function edges$hi($vertical, r) {
  return $vertical ? r.m11() : r.n11();
}
function edges$spanLo($vertical, r) {
  return $vertical ? r.os_1 : r.ns_1;
}
function edges$spanHi($vertical, r) {
  return $vertical ? r.n11() : r.m11();
}
function edges$covered($vertical, pos, a, others, atHigh) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(others, Collection)) {
      tmp = others.n();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = others.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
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
  var iterator = centers.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  // Inline function 'kotlin.math.abs' call
  var x = a - iterator.i();
  var d = Math.abs(x);
  // Inline function 'kotlin.math.min' call
  var b = $pitch - d;
  var minValue = Math.min(d, b);
  while (iterator.h()) {
    // Inline function 'kotlin.math.abs' call
    var x_0 = a - iterator.i();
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
    var inductionVariable = tmp0.td_1;
    var last = tmp0.ud_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        // Inline function 'kotlin.math.abs' call
        var x = a.o(it) - b.o(it);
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
    tmp = compareTo(a.o(tmp0_safe_receiver), b.o(tmp0_safe_receiver));
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function Planner() {
  this.xl_1 = 0.5;
  this.yl_1 = 4000;
  this.zl_1 = 5.0;
}
protoOf(Planner).am = function (surface, tile, settings) {
  var b = surface.y11();
  var rowShifts_0 = rowShifts(this, tile, settings.f11_1);
  var enough = this.b12(tile);
  var xEdges = this.i12(surface, true);
  var yEdges = this.i12(surface, false);
  if (!settings.g11_1.equals(Start_AUTO_getInstance())) {
    var ox = origin(this, settings.g11_1, b.ns_1, b.ps_1, xEdges, tile.z10_1, tile.r11(), rowShifts_0, enough);
    var oy = origin(this, settings.g11_1, b.os_1, b.qs_1, yEdges, tile.a11_1, tile.s11(), listOf(0.0), enough);
    return new Layout(surface, tile, settings, ox, oy, this.j12(surface, tile, settings.f11_1, ox, oy));
  }
  var xs = candidates(this, b.ns_1, b.ps_1, xEdges, tile.z10_1, tile.r11(), rowShifts_0, enough);
  var ys = candidates(this, b.os_1, b.qs_1, yEdges, tile.a11_1, tile.s11(), listOf(0.0), enough);
  var best = null;
  var bestKey = null;
  var _iterator__ex2g4s = xs.g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var ox_0 = _destruct__k2r9zo.va();
    var dx = _destruct__k2r9zo.wa();
    var _iterator__ex2g4s_0 = ys.g();
    while (_iterator__ex2g4s_0.h()) {
      var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
      var oy_0 = _destruct__k2r9zo_0.va();
      var dy = _destruct__k2r9zo_0.wa();
      var layout = new Layout(surface, tile, settings, ox_0, oy_0, this.j12(surface, tile, settings.f11_1, ox_0, oy_0));
      var tiles = layout.d11().j() + Estimator_instance.i11(layout.e11(), tile, settings.h11_1) | 0;
      var tmp = layout.c12() ? 0.0 : 1.0;
      var tmp_0 = -tiles;
      var tmp0 = layout.z11();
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
protoOf(Planner).i12 = function (surface, vertical) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var _iterator__ex2g4s = surface.tm_1.g();
  while (_iterator__ex2g4s.h()) {
    var a = _iterator__ex2g4s.i();
    if (!edges$covered(vertical, edges$lo(vertical, a), a, surface.tm_1, false)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Edge(edges$lo(vertical, a), true);
      out.e(element);
    }
    if (!edges$covered(vertical, edges$hi(vertical, a), a, surface.tm_1, true)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new Edge(edges$hi(vertical, a), false);
      out.e(element_0);
    }
  }
  var _iterator__ex2g4s_0 = surface.um_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var o = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = new Edge(edges$lo(vertical, o), false);
    out.e(element_1);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_2 = new Edge(edges$hi(vertical, o), true);
    out.e(element_2);
  }
  return out;
};
protoOf(Planner).f12 = function (edge, origin, shift, size, pitch) {
  var rel = mod_0(edge.d12_1 - origin - shift, pitch);
  if (rel < 1.0E-6 || rel >= size - 1.0E-6)
    return size;
  var piece = edge.e12_1 ? size - rel : rel;
  return piece < 5.0 ? size : piece;
};
protoOf(Planner).b12 = function (tile) {
  var tmp0 = tile.z10_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = tile.a11_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b_0 = Math.min(tmp0, b) / 3;
  return Math.min(50.0, b_0);
};
protoOf(Planner).j12 = function (surface, tile, pattern, ox, oy) {
  var b = surface.y11();
  var px = tile.r11();
  var py = tile.s11();
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  // Inline function 'kotlin.math.floor' call
  var x = (b.os_1 - oy) / py;
  var tmp$ret$1 = Math.floor(x);
  var r0 = numberToInt(tmp$ret$1) - 1 | 0;
  // Inline function 'kotlin.math.ceil' call
  var x_0 = (b.n11() - oy) / py;
  var tmp$ret$2 = Math.ceil(x_0);
  var r1 = numberToInt(tmp$ret$2);
  var inductionVariable = r0;
  if (inductionVariable <= r1)
    $l$loop: do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var ty = oy + r * py;
      if (ty >= b.n11() || ty + tile.a11_1 <= b.os_1)
        continue $l$loop;
      var x0 = ox + mod_0(r * pattern.v11_1 * px, px);
      // Inline function 'kotlin.math.floor' call
      var x_1 = (b.ns_1 - x0) / px;
      var tmp$ret$3 = Math.floor(x_1);
      var c0 = numberToInt(tmp$ret$3) - 1 | 0;
      // Inline function 'kotlin.math.ceil' call
      var x_2 = (b.m11() - x0) / px;
      var tmp$ret$4 = Math.ceil(x_2);
      var c1 = numberToInt(tmp$ret$4);
      var inductionVariable_0 = c0;
      if (inductionVariable_0 <= c1)
        $l$loop_1: do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var t = new Rect(x0 + c * px, ty, tile.z10_1, tile.a11_1);
          if (t.ns_1 >= b.m11() || t.m11() <= b.ns_1)
            continue $l$loop_1;
          // Inline function 'kotlin.collections.mapNotNull' call
          var tmp0 = surface.tm_1;
          // Inline function 'kotlin.collections.mapNotNullTo' call
          var destination = ArrayList_init_$Create$();
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s = tmp0.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            var tmp0_safe_receiver = t.p11(element);
            if (tmp0_safe_receiver == null)
              null;
            else {
              // Inline function 'kotlin.let' call
              destination.e(tmp0_safe_receiver);
            }
          }
          // Inline function 'kotlin.collections.flatMap' call
          // Inline function 'kotlin.collections.flatMapTo' call
          var destination_0 = ArrayList_init_$Create$();
          var _iterator__ex2g4s_0 = destination.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            var tmp0_0 = surface.um_1;
            // Inline function 'kotlin.collections.fold' call
            var accumulator = listOf(element_0);
            var _iterator__ex2g4s_1 = tmp0_0.g();
            while (_iterator__ex2g4s_1.h()) {
              var element_1 = _iterator__ex2g4s_1.i();
              // Inline function 'kotlin.collections.flatMap' call
              var tmp0_1 = accumulator;
              // Inline function 'kotlin.collections.flatMapTo' call
              var destination_1 = ArrayList_init_$Create$();
              var _iterator__ex2g4s_2 = tmp0_1.g();
              while (_iterator__ex2g4s_2.h()) {
                var element_2 = _iterator__ex2g4s_2.i();
                var list = element_2.q11(element_1);
                addAll(destination_1, list);
              }
              accumulator = destination_1;
            }
            var list_0 = accumulator;
            addAll(destination_0, list_0);
          }
          var pieces = destination_0;
          if (pieces.n())
            continue $l$loop_1;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_3 = new LaidTile(t, this.k12(pieces));
          out.e(element_3);
        }
         while (!(c === c1));
    }
     while (!(r === r1));
  return out;
};
protoOf(Planner).k12 = function (rects) {
  var list = toMutableList(rects);
  var changed = true;
  while (changed) {
    changed = false;
    var inductionVariable = 0;
    var last = list.j() - 1 | 0;
    if (inductionVariable <= last)
      loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        var last_0 = list.j() - 1 | 0;
        if (inductionVariable_0 <= last_0)
          $l$loop: do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (i === j)
              continue $l$loop;
            var a = list.o(i);
            var c = list.o(j);
            var tmp;
            var tmp_0;
            var tmp_1;
            // Inline function 'kotlin.math.abs' call
            var x = a.ns_1 - c.ns_1;
            if (Math.abs(x) < 1.0E-6) {
              // Inline function 'kotlin.math.abs' call
              var x_0 = a.ps_1 - c.ps_1;
              tmp_1 = Math.abs(x_0) < 1.0E-6;
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              // Inline function 'kotlin.math.abs' call
              var x_1 = a.n11() - c.os_1;
              tmp_0 = Math.abs(x_1) < 1.0E-6;
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp = new Rect(a.ns_1, a.os_1, a.ps_1, a.qs_1 + c.qs_1);
            } else {
              var tmp_2;
              var tmp_3;
              // Inline function 'kotlin.math.abs' call
              var x_2 = a.os_1 - c.os_1;
              if (Math.abs(x_2) < 1.0E-6) {
                // Inline function 'kotlin.math.abs' call
                var x_3 = a.qs_1 - c.qs_1;
                tmp_3 = Math.abs(x_3) < 1.0E-6;
              } else {
                tmp_3 = false;
              }
              if (tmp_3) {
                // Inline function 'kotlin.math.abs' call
                var x_4 = a.m11() - c.ns_1;
                tmp_2 = Math.abs(x_4) < 1.0E-6;
              } else {
                tmp_2 = false;
              }
              if (tmp_2) {
                tmp = new Rect(a.ns_1, a.os_1, a.ps_1 + c.ps_1, a.qs_1);
              } else {
                tmp = null;
              }
            }
            var m = tmp;
            if (!(m == null)) {
              // Inline function 'kotlin.comparisons.maxOf' call
              var tmp$ret$6 = Math.max(i, j);
              list.i2(tmp$ret$6);
              // Inline function 'kotlin.comparisons.minOf' call
              var tmp$ret$7 = Math.min(i, j);
              list.i2(tmp$ret$7);
              // Inline function 'kotlin.collections.plusAssign' call
              list.e(m);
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
protoOf(InternalHashMap).i4 = containsAllEntries;
protoOf($serializer).yh = typeParametersSerializers;
protoOf($serializer_0).yh = typeParametersSerializers;
protoOf($serializer_1).yh = typeParametersSerializers;
protoOf($serializer_2).yh = typeParametersSerializers;
protoOf($serializer_3).yh = typeParametersSerializers;
protoOf($serializer_4).yh = typeParametersSerializers;
//endregion
//region block: init
Companion_instance = new Companion();
Unit_instance = new Unit();
_stableSortingIsSupported = null;
Companion_instance_2 = new Companion_2();
CompletedContinuation_instance = new CompletedContinuation();
Companion_instance_4 = new Companion_4();
Companion_instance_5 = new Companion_5();
Companion_instance_6 = new Companion_6();
EmptyIterator_instance = new EmptyIterator();
NaturalOrderComparator_instance = new NaturalOrderComparator();
Key_instance = new Key();
Companion_instance_10 = new Companion_10();
State_instance = new State();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
Companion_instance_11 = new Companion_11();
LinearOptimizer_instance = new LinearOptimizer();
Companion_instance_14 = new Companion_14();
EdgeBanding_instance = new EdgeBanding();
PanelOptimizer_instance = new PanelOptimizer();
Shapes_instance = new Shapes();
FrameCalculator_instance = new FrameCalculator();
Companion_instance_17 = new Companion_17();
Companion_instance_19 = new Companion_19();
Companion_instance_21 = new Companion_21();
Companion_instance_28 = new Companion_28();
Estimator_instance = new Estimator();
Companion_instance_29 = new Companion_29();
Companion_instance_30 = new Companion_30();
Planner_instance = new Planner();
//endregion
//region block: exports
export {
  planPanels as planPanels,
  planBars as planBars,
  planTiles as planTiles,
  frameSystems as frameSystems,
  planFrame as planFrame,
  planRecipe as planRecipe,
};
//endregion

//# sourceMappingURL=0x-web.mjs.map
