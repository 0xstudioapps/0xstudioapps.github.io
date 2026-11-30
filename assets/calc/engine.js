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
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForCompanion(Companion);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_0);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForObject(Digit, 'Digit');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [KtList, Collection]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [KtSet, Collection]);
initMetadataForCompanion(Companion_1);
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [KtList, Collection]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapValuesDefault$iterator$1);
initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [KtSet, Collection]);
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
    var _iterator__ex2g4s = m.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.e5(entry);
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
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForClass(KClassImpl, 'KClassImpl');
initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForCompanion(Companion_3);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
initMetadataForClass(AbstractMap$values$1$iterator$1);
initMetadataForCompanion(Companion_4);
initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
initMetadataForCompanion(Companion_5);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForClass(IndexedValue, 'IndexedValue');
initMetadataForClass(IndexingIterable, 'IndexingIterable');
initMetadataForClass(IndexingIterator, 'IndexingIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(FilteringSequence$iterator$1);
initMetadataForClass(FilteringSequence, 'FilteringSequence');
initMetadataForClass(TransformingSequence$iterator$1);
initMetadataForClass(TransformingSequence, 'TransformingSequence');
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
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(Triple, 'Triple');
initMetadataForCompanion(Companion_9);
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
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
initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_4, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_5, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_6, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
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
initMetadataForClass(sam$kotlin_Comparator$0_7, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(PanelOptimizer, 'PanelOptimizer');
initMetadataForClass(Order, 'Order', VOID, Enum);
initMetadataForClass(SearchPlan, 'SearchPlan');
initMetadataForClass(Solution, 'Solution');
initMetadataForClass(sam$kotlin_Comparator$0_8, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Search, 'Search');
initMetadataForClass(sam$kotlin_Comparator$0_9, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(PartShape, 'PartShape', VOID, Enum);
initMetadataForClass(Point, 'Point');
initMetadataForClass(Blank, 'Blank');
initMetadataForObject(Shapes, 'Shapes');
initMetadataForClass(Materials, 'Materials', Materials);
initMetadataForClass(CutGroup, 'CutGroup');
initMetadataForClass(Estimate, 'Estimate');
initMetadataForClass(sam$kotlin_Comparator$0_10, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_11, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Estimator$tilesForCuts$Need, 'Need');
initMetadataForObject(Estimator, 'Estimator');
initMetadataForCompanion(Companion_12);
initMetadataForClass(Rect, 'Rect');
initMetadataForClass(Tile, 'Tile');
initMetadataForClass(Pattern, 'Pattern', VOID, Enum);
initMetadataForClass(Start, 'Start', VOID, Enum);
initMetadataForCompanion(Companion_13);
initMetadataForClass(Surface, 'Surface');
initMetadataForClass(LayoutSettings, 'LayoutSettings', LayoutSettings);
initMetadataForClass(LaidTile, 'LaidTile');
initMetadataForClass(Layout, 'Layout');
initMetadataForClass(Edge, 'Edge');
initMetadataForClass(sam$kotlin_Comparator$0_12, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_13, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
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
function firstOrNull(_this__u8e3s4) {
  return _this__u8e3s4.n() ? null : _this__u8e3s4.m(0);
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
          tmp_0 = _this__u8e3s4.m(0);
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
  if (_this__u8e3s4.n())
    throw NoSuchElementException_init_$Create$_0('Collection is empty.');
  return elementAt(_this__u8e3s4, random.p(_this__u8e3s4.h()));
}
function first(_this__u8e3s4) {
  if (_this__u8e3s4.n())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.m(0);
}
function toMutableList(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function withIndex(_this__u8e3s4) {
  return new IndexingIterable(withIndex$lambda(_this__u8e3s4));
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
function toMutableList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList(_this__u8e3s4);
  return toCollection(_this__u8e3s4, ArrayList_init_$Create$());
}
function elementAt(_this__u8e3s4, index) {
  if (isInterface(_this__u8e3s4, KtList))
    return _this__u8e3s4.m(index);
  return elementAtOrElse(_this__u8e3s4, index, elementAt$lambda(index));
}
function toCollection(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    destination.l(item);
  }
  return destination;
}
function elementAtOrElse(_this__u8e3s4, index, defaultValue) {
  if (isInterface(_this__u8e3s4, KtList)) {
    // Inline function 'kotlin.collections.getOrElse' call
    return (0 <= index ? index < _this__u8e3s4.h() : false) ? _this__u8e3s4.m(index) : defaultValue(index);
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
function withIndex$lambda($this_withIndex) {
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
function Entry() {
}
function KtMap() {
}
function KtSet() {
}
function Companion() {
}
var Companion_instance;
function Companion_getInstance() {
  return Companion_instance;
}
function Enum(name, ordinal) {
  this.d1_1 = name;
  this.e1_1 = ordinal;
}
protoOf(Enum).f1 = function (other) {
  return compareTo(this.e1_1, other.e1_1);
};
protoOf(Enum).c = function (other) {
  return this.f1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.d1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_0() {
  Companion_instance_0 = this;
  this.g1_1 = new Long(0, -2147483648);
  this.h1_1 = new Long(-1, 2147483647);
  this.i1_1 = 8;
  this.j1_1 = 64;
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
  this.k1_1 = low;
  this.l1_1 = high;
}
protoOf(Long).m1 = function (other) {
  return compare(this, other);
};
protoOf(Long).c = function (other) {
  return this.m1(other instanceof Long ? other : THROW_CCE());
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
  return _this__u8e3s4.k1_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.l1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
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
  return _this__u8e3s4.l1_1 === other.l1_1 && _this__u8e3s4.k1_1 === other.k1_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.k1_1 ^ l.l1_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.l1_1 < 0;
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.k1_1 >= 0 ? _this__u8e3s4.k1_1 : 4.294967296E9 + _this__u8e3s4.k1_1;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.l1_1 === 0 && _this__u8e3s4.k1_1 === 0;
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
  var a48 = _this__u8e3s4.l1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.l1_1 & 65535;
  var a16 = _this__u8e3s4.k1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.k1_1 & 65535;
  var b48 = other.l1_1 >>> 16 | 0;
  var b32 = other.l1_1 & 65535;
  var b16 = other.k1_1 >>> 16 | 0;
  var b00 = other.k1_1 & 65535;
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
  var a48 = _this__u8e3s4.l1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.l1_1 & 65535;
  var a16 = _this__u8e3s4.k1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.k1_1 & 65535;
  var b48 = other.l1_1 >>> 16 | 0;
  var b32 = other.l1_1 & 65535;
  var b16 = other.k1_1 >>> 16 | 0;
  var b00 = other.k1_1 & 65535;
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
  return (_this__u8e3s4.k1_1 & 1) === 1;
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.k1_1, ~_this__u8e3s4.l1_1);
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
      return new Long(_this__u8e3s4.k1_1 >>> numBits_0 | 0 | _this__u8e3s4.l1_1 << (32 - numBits_0 | 0), _this__u8e3s4.l1_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.l1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.l1_1 >= 0 ? 0 : -1);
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
      return new Long(_this__u8e3s4.k1_1 << numBits_0, _this__u8e3s4.l1_1 << numBits_0 | (_this__u8e3s4.k1_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.k1_1 << (numBits_0 - 32 | 0));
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
function anyToString(o) {
  return Object.prototype.toString.call(o);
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
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return fillFrom(_this__u8e3s4, new Int32Array(newSize));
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
  var index = binarySearchRange(Digit_getInstance().o1_1, ch);
  var diff = ch - Digit_getInstance().o1_1[index] | 0;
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
  tmp.o1_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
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
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function mapCapacity(expectedSize) {
  return expectedSize;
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
      list.p1(i, array[i]);
    }
     while (inductionVariable < last);
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).o = function (elements) {
  this.q1();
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
protoOf(AbstractMutableCollection).q1 = function () {
};
function IteratorImpl($outer) {
  this.t1_1 = $outer;
  this.r1_1 = 0;
  this.s1_1 = -1;
}
protoOf(IteratorImpl).f = function () {
  return this.r1_1 < this.t1_1.h();
};
protoOf(IteratorImpl).g = function () {
  if (!this.f())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.r1_1;
  this.r1_1 = _unary__edvuaz + 1 | 0;
  tmp.s1_1 = _unary__edvuaz;
  return this.t1_1.m(this.s1_1);
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.u1_1 = 0;
}
protoOf(AbstractMutableList).l = function (element) {
  this.q1();
  this.v1(this.h(), element);
  return true;
};
protoOf(AbstractMutableList).e = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).u = function (element) {
  return this.x1(element) >= 0;
};
protoOf(AbstractMutableList).x1 = function (element) {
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
  return Companion_instance_3.z1(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_3.a2(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.d2_1 = null;
  this.e2_1 = null;
}
protoOf(AbstractMutableMap).f2 = function () {
  return new HashMapValuesDefault(this);
};
protoOf(AbstractMutableMap).b1 = function () {
  var tmp0_elvis_lhs = this.e2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.f2();
    this.e2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).q1 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_5.k2(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_5.l2(this);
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
  tmp.m2_1 = this_0;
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
  Companion_instance_3.n2(index, $this.h());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_3.o2(index, $this.h());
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
protoOf(ArrayList).m = function (index) {
  return this.j_1[rangeCheck(this, index)];
};
protoOf(ArrayList).p1 = function (index, element) {
  this.q1();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.j_1[index];
  this.j_1[index] = element;
  return this_0;
};
protoOf(ArrayList).l = function (element) {
  this.q1();
  // Inline function 'kotlin.js.asDynamic' call
  this.j_1.push(element);
  this.u1_1 = this.u1_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).v1 = function (index, element) {
  this.q1();
  // Inline function 'kotlin.js.asDynamic' call
  this.j_1.splice(insertionRangeCheck(this, index), 0, element);
  this.u1_1 = this.u1_1 + 1 | 0;
};
protoOf(ArrayList).o = function (elements) {
  this.q1();
  if (elements.n())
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
  this.u1_1 = this.u1_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).w1 = function (index) {
  this.q1();
  rangeCheck(this, index);
  this.u1_1 = this.u1_1 + 1 | 0;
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
protoOf(ArrayList).x1 = function (element) {
  return indexOf(this.j_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.j_1);
};
protoOf(ArrayList).p2 = function () {
  return [].slice.call(this.j_1);
};
protoOf(ArrayList).toArray = function () {
  return this.p2();
};
protoOf(ArrayList).q1 = function () {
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
  $this.u2_1 = internalMap;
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
  HashMap_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
protoOf(HashMap).y = function (key) {
  return this.u2_1.w2(key);
};
protoOf(HashMap).z = function (value) {
  return this.u2_1.z(value);
};
protoOf(HashMap).f2 = function () {
  return new HashMapValues(this.u2_1);
};
protoOf(HashMap).c1 = function () {
  var tmp0_elvis_lhs = this.v2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.u2_1);
    this.v2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).a1 = function (key) {
  return this.u2_1.a1(key);
};
protoOf(HashMap).g2 = function (key, value) {
  return this.u2_1.g2(key, value);
};
protoOf(HashMap).h = function () {
  return this.u2_1.h();
};
function HashMap() {
  this.v2_1 = null;
}
function HashMapValues(backing) {
  AbstractMutableCollection.call(this);
  this.x2_1 = backing;
}
protoOf(HashMapValues).h = function () {
  return this.x2_1.h();
};
protoOf(HashMapValues).n = function () {
  return this.x2_1.h() === 0;
};
protoOf(HashMapValues).y2 = function (element) {
  return this.x2_1.z(element);
};
protoOf(HashMapValues).u = function (element) {
  if (!true)
    return false;
  return this.y2(element);
};
protoOf(HashMapValues).z2 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).l = function (element) {
  return this.z2(element);
};
protoOf(HashMapValues).a3 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).o = function (elements) {
  return this.a3(elements);
};
protoOf(HashMapValues).e = function () {
  return this.x2_1.b3();
};
protoOf(HashMapValues).q1 = function () {
  return this.x2_1.c3();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).e = function () {
  return this.e3_1.f3();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.e3_1 = backing;
}
protoOf(HashMapEntrySetBase).h = function () {
  return this.e3_1.h();
};
protoOf(HashMapEntrySetBase).n = function () {
  return this.e3_1.h() === 0;
};
protoOf(HashMapEntrySetBase).g3 = function (element) {
  return this.e3_1.i3(element);
};
protoOf(HashMapEntrySetBase).u = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.g3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).h3 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).l = function (element) {
  return this.h3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).o = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).v = function (elements) {
  return this.e3_1.j3(elements);
};
protoOf(HashMapEntrySetBase).q1 = function () {
  return this.e3_1.c3();
};
function HashMapValuesDefault$iterator$1($entryIterator) {
  this.k3_1 = $entryIterator;
}
protoOf(HashMapValuesDefault$iterator$1).f = function () {
  return this.k3_1.f();
};
protoOf(HashMapValuesDefault$iterator$1).g = function () {
  return this.k3_1.g().x();
};
function HashMapValuesDefault(backingMap) {
  AbstractMutableCollection.call(this);
  this.l3_1 = backingMap;
}
protoOf(HashMapValuesDefault).z2 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
};
protoOf(HashMapValuesDefault).l = function (element) {
  return this.z2(element);
};
protoOf(HashMapValuesDefault).y2 = function (element) {
  return this.l3_1.z(element);
};
protoOf(HashMapValuesDefault).u = function (element) {
  if (!true)
    return false;
  return this.y2(element);
};
protoOf(HashMapValuesDefault).e = function () {
  var entryIterator = this.l3_1.c1().e();
  return new HashMapValuesDefault$iterator$1(entryIterator);
};
protoOf(HashMapValuesDefault).h = function () {
  return this.l3_1.h();
};
protoOf(HashMapValuesDefault).q1 = function () {
  return this.l3_1.q1();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.m3_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).l = function (element) {
  return this.m3_1.g2(element, true) == null;
};
protoOf(HashSet).u = function (element) {
  return this.m3_1.w2(element);
};
protoOf(HashSet).n = function () {
  return this.m3_1.h() === 0;
};
protoOf(HashSet).e = function () {
  return this.m3_1.n3();
};
protoOf(HashSet).h = function () {
  return this.m3_1.h();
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
  if (!($this.y3_1.v3_1 === $this.a4_1))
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
function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.o3_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.r3_1.length;
}
function registerModification($this) {
  $this.v3_1 = $this.v3_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.t3_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.t3_1 | 0;
  var gaps = $this.t3_1 - $this.h() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_3.b4(_get_capacity__a9k9f3($this), minCapacity);
    $this.o3_1 = copyOfUninitializedElements($this.o3_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.p3_1;
    tmp.p3_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.q3_1 = copyOf($this.q3_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_2, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.p3_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.p3_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.u3_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.p3_1;
  while (i < $this.t3_1) {
    var hash = $this.q3_1[i];
    if (hash >= 0) {
      $this.o3_1[j] = $this.o3_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.q3_1[j] = hash;
        $this.r3_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.o3_1, j, $this.t3_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.t3_1);
  }
  $this.t3_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.t3_1 > $this.w3_1) {
    compact($this, false);
  }
  $this.r3_1 = new Int32Array(newHashSize);
  $this.u3_1 = computeShift(Companion_instance_2, newHashSize);
  var i = 0;
  while (i < $this.t3_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.o3_1[i]);
  var probesLeft = $this.s3_1;
  while (true) {
    var index = $this.r3_1[hash_0];
    if (index === 0) {
      $this.r3_1[hash_0] = i + 1 | 0;
      $this.q3_1[i] = hash_0;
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
  var probesLeft = $this.s3_1;
  while (true) {
    var index = $this.r3_1[hash_0];
    if (index === 0)
      return -1;
    if (equals($this.o3_1[index - 1 | 0], key))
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
  var i = $this.t3_1;
  $l$loop: while (true) {
    i = i - 1 | 0;
    if (!(i >= 0)) {
      break $l$loop;
    }
    if ($this.q3_1[i] >= 0 && equals(ensureNotNull($this.p3_1)[i], value))
      return i;
  }
  return -1;
}
function addKey($this, key) {
  $this.c3();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost(imul_0($this.s3_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.r3_1[hash_0];
      if (index === 0) {
        if ($this.t3_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.t3_1;
        $this.t3_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.o3_1[putIndex] = key;
        $this.q3_1[putIndex] = hash_0;
        $this.r3_1[hash_0] = putIndex + 1 | 0;
        $this.w3_1 = $this.w3_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.s3_1)
          $this.s3_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.o3_1[index - 1 | 0], key)) {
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
function contentEquals($this, other) {
  return $this.w3_1 === other.h() && $this.j3(other.c1());
}
function Companion_2() {
  this.c4_1 = -1640531527;
  this.d4_1 = 8;
  this.e4_1 = 2;
  this.f4_1 = -1;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  return Companion_instance_2;
}
function Itr(map) {
  this.g4_1 = map;
  this.h4_1 = 0;
  this.i4_1 = -1;
  this.j4_1 = this.g4_1.v3_1;
  this.k4();
}
protoOf(Itr).k4 = function () {
  while (this.h4_1 < this.g4_1.t3_1 && this.g4_1.q3_1[this.h4_1] < 0) {
    this.h4_1 = this.h4_1 + 1 | 0;
  }
};
protoOf(Itr).f = function () {
  return this.h4_1 < this.g4_1.t3_1;
};
protoOf(Itr).l4 = function () {
  if (!(this.g4_1.v3_1 === this.j4_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).g = function () {
  this.l4();
  if (this.h4_1 >= this.g4_1.t3_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.h4_1;
  this.h4_1 = _unary__edvuaz + 1 | 0;
  tmp.i4_1 = _unary__edvuaz;
  var result = this.g4_1.o3_1[this.i4_1];
  this.k4();
  return result;
};
function ValuesItr(map) {
  Itr.call(this, map);
}
protoOf(ValuesItr).g = function () {
  this.l4();
  if (this.h4_1 >= this.g4_1.t3_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.h4_1;
  this.h4_1 = _unary__edvuaz + 1 | 0;
  tmp.i4_1 = _unary__edvuaz;
  var result = ensureNotNull(this.g4_1.p3_1)[this.i4_1];
  this.k4();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).g = function () {
  this.l4();
  if (this.h4_1 >= this.g4_1.t3_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.h4_1;
  this.h4_1 = _unary__edvuaz + 1 | 0;
  tmp.i4_1 = _unary__edvuaz;
  var result = new EntryRef(this.g4_1, this.i4_1);
  this.k4();
  return result;
};
protoOf(EntriesItr).y4 = function () {
  if (this.h4_1 >= this.g4_1.t3_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.h4_1;
  this.h4_1 = _unary__edvuaz + 1 | 0;
  tmp.i4_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.g4_1.o3_1[this.i4_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.g4_1.p3_1)[this.i4_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.k4();
  return result;
};
protoOf(EntriesItr).z4 = function (sb) {
  if (this.h4_1 >= this.g4_1.t3_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.h4_1;
  this.h4_1 = _unary__edvuaz + 1 | 0;
  tmp.i4_1 = _unary__edvuaz;
  var key = this.g4_1.o3_1[this.i4_1];
  if (equals(key, this.g4_1))
    sb.c5('(this Map)');
  else
    sb.b5(key);
  sb.d5(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.g4_1.p3_1)[this.i4_1];
  if (equals(value, this.g4_1))
    sb.c5('(this Map)');
  else
    sb.b5(value);
  this.k4();
};
function EntryRef(map, index) {
  this.y3_1 = map;
  this.z3_1 = index;
  this.a4_1 = this.y3_1.v3_1;
}
protoOf(EntryRef).w = function () {
  checkForComodification(this);
  return this.y3_1.o3_1[this.z3_1];
};
protoOf(EntryRef).x = function () {
  checkForComodification(this);
  return ensureNotNull(this.y3_1.p3_1)[this.z3_1];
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
  this.o3_1 = keysArray;
  this.p3_1 = valuesArray;
  this.q3_1 = presenceArray;
  this.r3_1 = hashArray;
  this.s3_1 = maxProbeDistance;
  this.t3_1 = length;
  this.u3_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
  this.v3_1 = 0;
  this.w3_1 = 0;
  this.x3_1 = false;
}
protoOf(InternalHashMap).h = function () {
  return this.w3_1;
};
protoOf(InternalHashMap).z = function (value) {
  return findValue(this, value) >= 0;
};
protoOf(InternalHashMap).a1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.p3_1)[index];
};
protoOf(InternalHashMap).w2 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).g2 = function (key, value) {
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
      tmp_0 = contentEquals(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.f3();
  while (it.f()) {
    result = result + it.y4() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.w3_1, 3) | 0);
  sb.c5('{');
  var i = 0;
  var it = this.f3();
  while (it.f()) {
    if (i > 0) {
      sb.c5(', ');
    }
    it.z4(sb);
    i = i + 1 | 0;
  }
  sb.c5('}');
  return sb.toString();
};
protoOf(InternalHashMap).c3 = function () {
  if (this.x3_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).i3 = function (entry) {
  var index = findKey(this, entry.w());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.p3_1)[index], entry.x());
};
protoOf(InternalHashMap).e5 = function (entry) {
  return this.i3(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).n3 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).b3 = function () {
  return new ValuesItr(this);
};
protoOf(InternalHashMap).f3 = function () {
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
protoOf(LinkedHashMap).q1 = function () {
  return this.u2_1.c3();
};
function LinkedHashMap() {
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
function PrimitiveKClassImpl(jClass, givenSimpleName, isInstanceFunction) {
  KClassImpl.call(this);
  this.n5_1 = jClass;
  this.o5_1 = givenSimpleName;
  this.p5_1 = isInstanceFunction;
}
protoOf(PrimitiveKClassImpl).q5 = function () {
  return this.n5_1;
};
protoOf(PrimitiveKClassImpl).equals = function (other) {
  if (!(other instanceof PrimitiveKClassImpl))
    return false;
  return protoOf(KClassImpl).equals.call(this, other) && this.o5_1 === other.o5_1;
};
protoOf(PrimitiveKClassImpl).r5 = function () {
  return this.o5_1;
};
function KClassImpl() {
}
protoOf(KClassImpl).equals = function (other) {
  var tmp;
  if (other instanceof NothingKClassImpl) {
    tmp = false;
  } else {
    if (other instanceof KClassImpl) {
      tmp = equals(this.q5(), other.q5());
    } else {
      tmp = false;
    }
  }
  return tmp;
};
protoOf(KClassImpl).hashCode = function () {
  var tmp0_safe_receiver = this.r5();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
};
protoOf(KClassImpl).toString = function () {
  return 'class ' + this.r5();
};
function NothingKClassImpl() {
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
  this.a5_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.a5_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.a5_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).d5 = function (value) {
  this.a5_1 = this.a5_1 + toString(value);
  return this;
};
protoOf(StringBuilder).d = function (value) {
  this.a5_1 = this.a5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).b5 = function (value) {
  this.a5_1 = this.a5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).c5 = function (value) {
  var tmp = this;
  var tmp_0 = this.a5_1;
  tmp.a5_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.a5_1;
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
  this.s5_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).t5 = function (a, b) {
  return this.s5_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0).n1 = function () {
  return this.s5_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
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
function startsWith(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeStartsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.startsWith(prefix, 0);
  } else
    return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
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
protoOf(AbstractCollection).u = function (element) {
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
      tmp = elements.n();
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
protoOf(AbstractCollection).n = function () {
  return this.h() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function IteratorImpl_0($outer) {
  this.v5_1 = $outer;
  this.u5_1 = 0;
}
protoOf(IteratorImpl_0).f = function () {
  return this.u5_1 < this.v5_1.h();
};
protoOf(IteratorImpl_0).g = function () {
  if (!this.f())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.u5_1;
  this.u5_1 = _unary__edvuaz + 1 | 0;
  return this.v5_1.m(_unary__edvuaz);
};
function Companion_3() {
  this.y1_1 = 2147483639;
}
protoOf(Companion_3).n2 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_3).o2 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_3).b4 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_3).a2 = function (c) {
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
protoOf(Companion_3).z1 = function (c, other) {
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
  return Companion_instance_3.z1(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_3.a2(this);
};
function AbstractMap$values$1$iterator$1($entryIterator) {
  this.w5_1 = $entryIterator;
}
protoOf(AbstractMap$values$1$iterator$1).f = function () {
  return this.w5_1.f();
};
protoOf(AbstractMap$values$1$iterator$1).g = function () {
  return this.w5_1.g().x();
};
function toString_2($this, entry) {
  return toString_3($this, entry.w()) + '=' + toString_3($this, entry.x());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.c1();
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
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap$values$1(this$0) {
  this.x5_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(AbstractMap$values$1).y2 = function (element) {
  return this.x5_1.z(element);
};
protoOf(AbstractMap$values$1).u = function (element) {
  if (!true)
    return false;
  return this.y2(element);
};
protoOf(AbstractMap$values$1).e = function () {
  var entryIterator = this.x5_1.c1().e();
  return new AbstractMap$values$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$values$1).h = function () {
  return this.x5_1.h();
};
function AbstractMap() {
  this.h2_1 = null;
  this.i2_1 = null;
}
protoOf(AbstractMap).y = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).z = function (value) {
  var tmp0 = this.c1();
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
protoOf(AbstractMap).j2 = function (entry) {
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
  var tmp0 = other.c1();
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
    var _iterator__ex2g4s = tmp0.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (!this.j2(element)) {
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
  return hashCode_0(this.c1());
};
protoOf(AbstractMap).h = function () {
  return this.c1().h();
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.c1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
protoOf(AbstractMap).b1 = function () {
  if (this.i2_1 == null) {
    var tmp = this;
    tmp.i2_1 = new AbstractMap$values$1(this);
  }
  return ensureNotNull(this.i2_1);
};
function Companion_5() {
}
protoOf(Companion_5).l2 = function (c) {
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
protoOf(Companion_5).k2 = function (c, other) {
  if (!(c.h() === other.h()))
    return false;
  return c.v(other);
};
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function collectionToArrayCommonImpl(collection) {
  if (collection.n()) {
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
function get_indices(_this__u8e3s4) {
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
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.h()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.m(0));
    default:
      return _this__u8e3s4;
  }
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function EmptyList() {
  EmptyList_instance = this;
  this.y5_1 = new Long(-1478467534, -1720727600);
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
protoOf(EmptyList).h = function () {
  return 0;
};
protoOf(EmptyList).n = function () {
  return true;
};
protoOf(EmptyList).z5 = function (element) {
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
  return this.z5(tmp);
};
protoOf(EmptyList).m = function (index) {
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
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.h() - 1 | 0;
}
function IndexedValue(index, value) {
  this.a6_1 = index;
  this.b6_1 = value;
}
protoOf(IndexedValue).toString = function () {
  return 'IndexedValue(index=' + this.a6_1 + ', value=' + toString_0(this.b6_1) + ')';
};
protoOf(IndexedValue).hashCode = function () {
  var result = this.a6_1;
  result = imul_0(result, 31) + (this.b6_1 == null ? 0 : hashCode_0(this.b6_1)) | 0;
  return result;
};
protoOf(IndexedValue).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof IndexedValue))
    return false;
  if (!(this.a6_1 === other.a6_1))
    return false;
  if (!equals(this.b6_1, other.b6_1))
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
  this.c6_1 = iteratorFactory;
}
protoOf(IndexingIterable).e = function () {
  return new IndexingIterator(this.c6_1());
};
function IndexingIterator(iterator) {
  this.d6_1 = iterator;
  this.e6_1 = 0;
}
protoOf(IndexingIterator).f = function () {
  return this.d6_1.f();
};
protoOf(IndexingIterator).g = function () {
  var _unary__edvuaz = this.e6_1;
  this.e6_1 = _unary__edvuaz + 1 | 0;
  return new IndexedValue(checkIndexOverflow(_unary__edvuaz), this.d6_1.g());
};
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.f6(key);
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
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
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
  return this.g6();
};
function calcNext($this) {
  while ($this.h6_1.f()) {
    var item = $this.h6_1.g();
    if ($this.k6_1.n6_1(item) === $this.k6_1.m6_1) {
      $this.j6_1 = item;
      $this.i6_1 = 1;
      return Unit_instance;
    }
  }
  $this.i6_1 = 0;
}
function FilteringSequence$iterator$1(this$0) {
  this.k6_1 = this$0;
  this.h6_1 = this$0.l6_1.e();
  this.i6_1 = -1;
  this.j6_1 = null;
}
protoOf(FilteringSequence$iterator$1).g = function () {
  if (this.i6_1 === -1) {
    calcNext(this);
  }
  if (this.i6_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var result = this.j6_1;
  this.j6_1 = null;
  this.i6_1 = -1;
  return result;
};
protoOf(FilteringSequence$iterator$1).f = function () {
  if (this.i6_1 === -1) {
    calcNext(this);
  }
  return this.i6_1 === 1;
};
function FilteringSequence(sequence, sendWhen, predicate) {
  sendWhen = sendWhen === VOID ? true : sendWhen;
  this.l6_1 = sequence;
  this.m6_1 = sendWhen;
  this.n6_1 = predicate;
}
protoOf(FilteringSequence).e = function () {
  return new FilteringSequence$iterator$1(this);
};
function TransformingSequence$iterator$1(this$0) {
  this.p6_1 = this$0;
  this.o6_1 = this$0.q6_1.e();
}
protoOf(TransformingSequence$iterator$1).g = function () {
  return this.p6_1.r6_1(this.o6_1.g());
};
protoOf(TransformingSequence$iterator$1).f = function () {
  return this.o6_1.f();
};
function TransformingSequence(sequence, transformer) {
  this.q6_1 = sequence;
  this.r6_1 = transformer;
}
protoOf(TransformingSequence).e = function () {
  return new TransformingSequence$iterator$1(this);
};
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
  this.s6_1 = entries;
}
protoOf(EnumEntriesList).h = function () {
  return this.s6_1.length;
};
protoOf(EnumEntriesList).m = function (index) {
  Companion_instance_3.n2(index, this.s6_1.length);
  return this.s6_1[index];
};
protoOf(EnumEntriesList).t6 = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.s6_1, element.e1_1);
  return target === element;
};
protoOf(EnumEntriesList).u = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.t6(element instanceof Enum ? element : THROW_CCE());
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
  this.u6_1 = defaultPlatformRandom();
}
protoOf(Default).v6 = function (bitCount) {
  return this.u6_1.v6(bitCount);
};
protoOf(Default).g6 = function () {
  return this.u6_1.g6();
};
protoOf(Default).p = function (until) {
  return this.u6_1.p(until);
};
protoOf(Default).w6 = function (from, until) {
  return this.u6_1.w6(from, until);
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
protoOf(Random).g6 = function () {
  return this.v6(32);
};
protoOf(Random).p = function (until) {
  return this.w6(0, until);
};
protoOf(Random).w6 = function (from, until) {
  checkRangeBounds(from, until);
  var n = until - from | 0;
  if (n > 0 || n === -2147483648) {
    var tmp;
    if ((n & (-n | 0)) === n) {
      var bitCount = fastLog2(n);
      tmp = this.v6(bitCount);
    } else {
      var v;
      do {
        var bits = this.g6() >>> 1 | 0;
        v = bits % n | 0;
      }
       while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
      tmp = v;
    }
    var rnd = tmp;
    return from + rnd | 0;
  } else {
    while (true) {
      var rnd_0 = this.g6();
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
  if (!!(($this.x6_1 | $this.y6_1 | $this.z6_1 | $this.a7_1 | $this.b7_1) === 0)) {
    var message = 'Initial state must have at least one non-zero element.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function Companion_6() {
  Companion_instance_6 = this;
  this.d7_1 = new Long(0, 0);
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
  this.x6_1 = x;
  this.y6_1 = y;
  this.z6_1 = z;
  this.a7_1 = w;
  this.b7_1 = v;
  this.c7_1 = addend;
  checkInvariants(this);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 64)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.g6();
    }
     while (inductionVariable < 64);
}
protoOf(XorWowRandom).g6 = function () {
  var t = this.x6_1;
  t = t ^ (t >>> 2 | 0);
  this.x6_1 = this.y6_1;
  this.y6_1 = this.z6_1;
  this.z6_1 = this.a7_1;
  var v0 = this.b7_1;
  this.a7_1 = v0;
  t = t ^ t << 1 ^ v0 ^ v0 << 4;
  this.b7_1 = t;
  this.c7_1 = this.c7_1 + 362437 | 0;
  return t + this.c7_1 | 0;
};
protoOf(XorWowRandom).v6 = function (bitCount) {
  return takeUpperBits(this.g6(), bitCount);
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
protoOf(IntRange).n = function () {
  return this.h7_1 > this.i7_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.n() && other.n() || (this.h7_1 === other.h7_1 && this.i7_1 === other.i7_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.n() ? -1 : imul_0(31, this.h7_1) + this.i7_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.h7_1 + '..' + this.i7_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.k7_1 = step;
  this.l7_1 = last;
  this.m7_1 = this.k7_1 > 0 ? first <= last : first >= last;
  this.n7_1 = this.m7_1 ? first : this.l7_1;
}
protoOf(IntProgressionIterator).f = function () {
  return this.m7_1;
};
protoOf(IntProgressionIterator).g6 = function () {
  var value = this.n7_1;
  if (value === this.l7_1) {
    if (!this.m7_1)
      throw NoSuchElementException_init_$Create$();
    this.m7_1 = false;
  } else {
    this.n7_1 = this.n7_1 + this.k7_1 | 0;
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
  this.h7_1 = start;
  this.i7_1 = getProgressionLastElement(start, endInclusive, step);
  this.j7_1 = step;
}
protoOf(IntProgression).e = function () {
  return new IntProgressionIterator(this.h7_1, this.i7_1, this.j7_1);
};
protoOf(IntProgression).n = function () {
  return this.j7_1 > 0 ? this.h7_1 > this.i7_1 : this.h7_1 < this.i7_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.n() && other.n() || (this.h7_1 === other.h7_1 && this.i7_1 === other.i7_1 && this.j7_1 === other.j7_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.n() ? -1 : imul_0(31, imul_0(31, this.h7_1) + this.i7_1 | 0) + this.j7_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.j7_1 > 0 ? '' + this.h7_1 + '..' + this.i7_1 + ' step ' + this.j7_1 : '' + this.h7_1 + ' downTo ' + this.i7_1 + ' step ' + (-this.j7_1 | 0);
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.d(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.d(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.d5(element.o7_1);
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
function numberFormatError(input) {
  throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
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
function Pair(first, second) {
  this.p7_1 = first;
  this.q7_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.p7_1) + ', ' + toString_0(this.q7_1) + ')';
};
protoOf(Pair).r7 = function () {
  return this.p7_1;
};
protoOf(Pair).s7 = function () {
  return this.q7_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.p7_1 == null ? 0 : hashCode_0(this.p7_1);
  result = imul_0(result, 31) + (this.q7_1 == null ? 0 : hashCode_0(this.q7_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.p7_1, other.p7_1))
    return false;
  if (!equals(this.q7_1, other.q7_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function Triple(first, second, third) {
  this.t7_1 = first;
  this.u7_1 = second;
  this.v7_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.t7_1) + ', ' + toString_0(this.u7_1) + ', ' + toString_0(this.v7_1) + ')';
};
protoOf(Triple).hashCode = function () {
  var result = this.t7_1 == null ? 0 : hashCode_0(this.t7_1);
  result = imul_0(result, 31) + (this.u7_1 == null ? 0 : hashCode_0(this.u7_1)) | 0;
  result = imul_0(result, 31) + (this.v7_1 == null ? 0 : hashCode_0(this.v7_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  if (!equals(this.t7_1, other.t7_1))
    return false;
  if (!equals(this.u7_1, other.u7_1))
    return false;
  if (!equals(this.v7_1, other.v7_1))
    return false;
  return true;
};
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
  var tmp_7 = Companion_instance_11.w7(num(input.trim));
  var tmp_8 = num(input.minOffcutLength, 200.0);
  var tmp_9 = num(input.minOffcutWidth, 100.0);
  var tmp_10 = input.thorough == true ? Effort_THOROUGH_getInstance() : Effort_NORMAL_getInstance();
  var tmp0_subject = input.firstCut;
  var settings = new PanelSettings(tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, VOID, tmp0_subject == 'length' ? CutDirection_ALONG_LENGTH_getInstance() : tmp0_subject == 'width' ? CutDirection_ALONG_WIDTH_getInstance() : null, input.priority == 'cuts' ? Priority_FEWEST_CUTS_getInstance() : Priority_LEAST_WASTE_getInstance());
  var result = PanelOptimizer_instance.x7(listOf(stock), parts, settings);
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(parts, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = parts.e();
  while (_iterator__ex2g4s_0.f()) {
    var element = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element.y7_1, element.c8_1);
    destination_0.g2(pair.p7_1, pair.q7_1);
  }
  var labels = destination_0;
  var out = obj();
  out.sheetCount = result.o8();
  out.utilization = result.p8();
  out.totalArea = result.q8();
  out.usedArea = result.r8();
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s_1 = result.s8().e();
  while (_iterator__ex2g4s_1.f()) {
    var element_0 = _iterator__ex2g4s_1.g();
    var tmp_11 = sum;
    sum = tmp_11 + element_0.x8();
  }
  out.offcutArea = sum;
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var _iterator__ex2g4s_2 = result.l8_1.e();
  while (_iterator__ex2g4s_2.f()) {
    var element_1 = _iterator__ex2g4s_2.g();
    var tmp_12 = sum_0;
    sum_0 = tmp_12 + element_1.a9_1.h() | 0;
  }
  out.cutCount = sum_0;
  out.cutLength = result.c9();
  // Inline function 'kotlin.collections.map' call
  var this_1 = result.l8_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_3 = this_1.e();
  while (_iterator__ex2g4s_3.f()) {
    var item_0 = _iterator__ex2g4s_3.g();
    var o = obj();
    o.length = item_0.y8_1.e9_1;
    o.width = item_0.y8_1.f9_1;
    o.utilization = item_0.p8();
    // Inline function 'kotlin.collections.sumOf' call
    var sum_1 = 0;
    var _iterator__ex2g4s_4 = item_0.b9_1.e();
    while (_iterator__ex2g4s_4.f()) {
      var element_2 = _iterator__ex2g4s_4.g();
      var tmp_13 = sum_1;
      sum_1 = tmp_13 + element_2.x8();
    }
    o.offcutArea = sum_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = item_0.z8_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_5 = this_2.e();
    while (_iterator__ex2g4s_5.f()) {
      var item_1 = _iterator__ex2g4s_5.g();
      var q = obj();
      q.part = toInt(removePrefix(item_1.l9_1, 'p'));
      q.label = item_1.m9_1;
      q.x = item_1.n9_1;
      q.y = item_1.o9_1;
      q.length = item_1.p9_1;
      q.width = item_1.q9_1;
      q.rotated = item_1.r9_1;
      destination_2.l(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.placements = copyToArray(destination_2);
    // Inline function 'kotlin.collections.map' call
    var this_3 = item_0.b9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s_6 = this_3.e();
    while (_iterator__ex2g4s_6.f()) {
      var item_2 = _iterator__ex2g4s_6.g();
      var q_0 = obj();
      q_0.x = item_2.t8_1;
      q_0.y = item_2.u8_1;
      q_0.length = item_2.v8_1;
      q_0.width = item_2.w8_1;
      destination_3.l(q_0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.offcuts = copyToArray(destination_3);
    // Inline function 'kotlin.collections.map' call
    var this_4 = item_0.a9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var _iterator__ex2g4s_7 = this_4.e();
    while (_iterator__ex2g4s_7.f()) {
      var item_3 = _iterator__ex2g4s_7.g();
      var q_1 = obj();
      q_1.order = item_3.x9_1;
      q_1.alongLength = item_3.y9_1.equals(CutDirection_ALONG_LENGTH_getInstance());
      q_1.position = item_3.z9_1;
      q_1.from = item_3.aa_1;
      q_1.to = item_3.ba_1;
      destination_4.l(q_1);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.cuts = copyToArray(destination_4);
    destination_1.l(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.sheets = copyToArray(destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_5 = result.m8_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
  var _iterator__ex2g4s_8 = this_5.e();
  while (_iterator__ex2g4s_8.f()) {
    var item_4 = _iterator__ex2g4s_8.g();
    var q_2 = obj();
    var tmp0_elvis_lhs = labels.a1(item_4.ga_1);
    q_2.label = tmp0_elvis_lhs == null ? item_4.ha_1 : tmp0_elvis_lhs;
    q_2.count = item_4.ia_1;
    q_2.reason = item_4.ja_1.d1_1;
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
  var result = LinearOptimizer_instance.la(listOf(stock), parts, settings);
  // Inline function 'kotlin.collections.associate' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(parts, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s_0 = parts.e();
  while (_iterator__ex2g4s_0.f()) {
    var element = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var pair = to(element.ma_1, element.pa_1);
    destination_0.g2(pair.p7_1, pair.q7_1);
  }
  var labels = destination_0;
  var out = obj();
  out.barCount = result.ta();
  out.utilization = result.p8();
  out.totalLength = result.ua();
  out.usedLength = result.va();
  // Inline function 'kotlin.collections.map' call
  var this_1 = result.ra_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_1 = this_1.e();
  while (_iterator__ex2g4s_1.f()) {
    var item_0 = _iterator__ex2g4s_1.g();
    var o = obj();
    o.length = item_0.cb_1.xa_1;
    o.utilization = item_0.p8();
    o.leftover = item_0.fb_1;
    o.reusableOffcut = item_0.gb_1;
    // Inline function 'kotlin.collections.map' call
    var this_2 = item_0.db_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_2 = this_2.e();
    while (_iterator__ex2g4s_2.f()) {
      var item_1 = _iterator__ex2g4s_2.g();
      var q = obj();
      q.part = toInt(removePrefix(item_1.hb_1, 'p'));
      q.label = item_1.ib_1;
      q.start = item_1.jb_1;
      q.length = item_1.kb_1;
      destination_2.l(q);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.pieces = copyToArray(destination_2);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_3 = item_0.eb_1;
    o.cuts = copyToArray(this_3);
    destination_1.l(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.bars = copyToArray(destination_1);
  // Inline function 'kotlin.collections.map' call
  var this_4 = result.sa_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
  var _iterator__ex2g4s_3 = this_4.e();
  while (_iterator__ex2g4s_3.f()) {
    var item_2 = _iterator__ex2g4s_3.g();
    var q_0 = obj();
    var tmp0_elvis_lhs = labels.a1(item_2.ga_1);
    q_0.label = tmp0_elvis_lhs == null ? item_2.ha_1 : tmp0_elvis_lhs;
    q_0.count = item_2.ia_1;
    q_0.reason = item_2.ja_1.d1_1;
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
    tmp = Companion_instance_13.mb(w, h, nw, nh);
  } else {
    tmp = Companion_instance_13.lb(w, h);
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
  var layout = Planner_instance.pb(surface, tile, new LayoutSettings(pattern, start, num(input.kerf, 2.0)));
  // Inline function 'kotlin.takeIf' call
  var this_0 = numberToInt(num(input.perBox));
  var tmp_2;
  if (this_0 > 0) {
    tmp_2 = this_0;
  } else {
    tmp_2 = null;
  }
  var perBox = tmp_2;
  var est = Estimator_instance.qb(layout, new Materials(num(input.breakage, 5.0), perBox));
  var out = obj();
  out.areaM2 = est.rb_1;
  out.fullTiles = est.sb_1;
  out.cutTiles = est.tb_1;
  out.tilesForCuts = est.ub_1;
  out.tilesNeeded = est.vb_1;
  out.tilesToBuy = est.wb_1;
  var tmp2_elvis_lhs = est.xb_1;
  out.boxes = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  out.adhesiveKg = est.yb_1;
  out.groutKg = est.zb_1;
  out.originX = layout.fc_1;
  out.originY = layout.gc_1;
  // Inline function 'kotlin.collections.map' call
  var this_1 = surface.ic_1;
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
  var this_2 = est.bc_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_0 = this_2.e();
  while (_iterator__ex2g4s_0.f()) {
    var item_0 = _iterator__ex2g4s_0.g();
    var o = obj();
    o.length = item_0.kc_1;
    o.width = item_0.lc_1;
    o.count = item_0.mc_1;
    o.notched = item_0.nc_1;
    destination_0.l(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  out.cuts = copyToArray(destination_0);
  // Inline function 'kotlin.collections.map' call
  var this_3 = take(layout.hc_1, 3000);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var _iterator__ex2g4s_1 = this_3.e();
  while (_iterator__ex2g4s_1.f()) {
    var item_1 = _iterator__ex2g4s_1.g();
    var o_0 = obj();
    o_0.tile = planTiles$rect(item_1.oc_1);
    o_0.full = item_1.qc();
    o_0.gap = item_1.rc();
    // Inline function 'kotlin.collections.map' call
    var this_4 = item_1.pc_1;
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
  out.tileCount = layout.hc_1.h();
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
function planTiles$rect(r) {
  var o = obj();
  o.x = r.sc_1;
  o.y = r.tc_1;
  o.w = r.uc_1;
  o.h = r.vc_1;
  return o;
}
function node($this, x, y, w, h) {
  // Inline function 'kotlin.also' call
  var this_0 = new FreeRect(x, y, w, h, $this.gd_1.h());
  // Inline function 'kotlin.collections.plusAssign' call
  $this.gd_1.l(this_0);
  return this_0;
}
function splitFree($this, r, w, h, rule) {
  var lw = r.kd_1 - w;
  var lh = r.ld_1 - h;
  var tmp0_subject = $this.xc_1.td_1;
  var tmp;
  switch (tmp0_subject == null ? -1 : tmp0_subject.e1_1) {
    case 0:
      // Inline function 'kotlin.takeIf' call

      var tmp_0;
      if (r.id_1 <= 1.0E-6 && r.kd_1 >= $this.bd_1 - 1.0E-6) {
        tmp_0 = true;
      } else {
        tmp_0 = null;
      }

      tmp = tmp_0;
      break;
    case 1:
      // Inline function 'kotlin.takeIf' call

      var tmp_1;
      if (r.jd_1 <= 1.0E-6 && r.ld_1 >= $this.cd_1 - 1.0E-6) {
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
    switch (rule.e1_1) {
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
        tmp_3 = r.kd_1 <= r.ld_1;
        break;
      case 5:
        tmp_3 = r.kd_1 > r.ld_1;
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
      var near = node($this, r.id_1, r.jd_1, r.kd_1, h);
      var rest = node($this, r.id_1, r.jd_1 + h, r.kd_1, lh);
      addCut($this, CutDirection_ALONG_LENGTH_getInstance(), r.jd_1 + h, r.id_1, r.id_1 + r.kd_1, piece, near, rest);
      piece = near;
    }
    if (lw > 1.0E-6) {
      var near_0 = node($this, r.id_1, r.jd_1, w, h);
      var rest_0 = node($this, r.id_1 + w, r.jd_1, lw, h);
      addCut($this, CutDirection_ALONG_WIDTH_getInstance(), r.id_1 + w, r.jd_1, r.jd_1 + h, piece, near_0, rest_0);
    }
  } else {
    if (lw > 1.0E-6) {
      var near_1 = node($this, r.id_1, r.jd_1, w, r.ld_1);
      var rest_1 = node($this, r.id_1 + w, r.jd_1, lw, r.ld_1);
      addCut($this, CutDirection_ALONG_WIDTH_getInstance(), r.id_1 + w, r.jd_1, r.jd_1 + r.ld_1, piece, near_1, rest_1);
      piece = near_1;
    }
    if (lh > 1.0E-6) {
      var near_2 = node($this, r.id_1, r.jd_1, w, h);
      var rest_2 = node($this, r.id_1, r.jd_1 + h, w, lh);
      addCut($this, CutDirection_ALONG_LENGTH_getInstance(), r.jd_1 + h, r.id_1, r.id_1 + w, piece, near_2, rest_2);
    }
  }
}
function addCut($this, direction, boundary, from, to, piece, near, rest) {
  var tmp0 = $this.fd_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new RawCut(direction, boundary, from, to, piece.md_1, near.md_1, rest.md_1);
  tmp0.l(element);
  if (rest.kd_1 > $this.yc_1 + 1.0E-6 && rest.ld_1 > $this.yc_1 + 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    $this.dd_1.l(rest);
  }
}
function sequence($this) {
  // Inline function 'kotlin.collections.associateBy' call
  var this_0 = $this.fd_1;
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s = this_0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp$ret$2 = element.zd_1;
    destination.g2(tmp$ret$2, element);
  }
  var byNode = destination;
  var out = ArrayList_init_$Create$_0($this.fd_1.h());
  sequence$visit(byNode, $this, out, 0, 1);
  return out;
}
function Companion_9() {
  Companion_instance_9 = this;
  var tmp = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp.ce_1 = booleanArrayOf([false, true]);
  var tmp_0 = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp_0.de_1 = booleanArrayOf([false]);
}
var Companion_instance_9;
function Companion_getInstance_9() {
  if (Companion_instance_9 == null)
    new Companion_9();
  return Companion_instance_9;
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.ee_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).t5 = function (a, b) {
  return this.ee_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).n1 = function () {
  return this.ee_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sam$kotlin_Comparator$0_1(function_0) {
  this.fe_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).t5 = function (a, b) {
  return this.fe_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).n1 = function () {
  return this.fe_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function GuillotineSheet$toLayout$lambda(this$0) {
  return function (it) {
    return new Offcut(this$0.zc_1 + it.id_1, this$0.ad_1 + it.jd_1, it.kd_1 - this$0.yc_1, it.ld_1 - this$0.yc_1);
  };
}
function GuillotineSheet$toLayout$lambda_0(this$0) {
  return function (o) {
    var tmp0 = o.v8_1;
    // Inline function 'kotlin.math.max' call
    var b = o.w8_1;
    var long = Math.max(tmp0, b);
    var tmp0_0 = o.v8_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = o.w8_1;
    var short = Math.min(tmp0_0, b_0);
    return long + 1.0E-6 >= this$0.xc_1.pd_1 && short + 1.0E-6 >= this$0.xc_1.qd_1;
  };
}
function GuillotineSheet$toLayout$lambda_1(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.x8();
  var tmp$ret$2 = a.x8();
  return compareValues(tmp, tmp$ret$2);
}
function sequence$visit$collect(byNode, direction, group, strips, n) {
  var c = byNode.a1(n);
  if (!(c == null) && c.vd_1.equals(direction)) {
    // Inline function 'kotlin.collections.plusAssign' call
    group.l(c);
    sequence$visit$collect(byNode, direction, group, strips, c.ae_1);
    sequence$visit$collect(byNode, direction, group, strips, c.be_1);
  } else {
    // Inline function 'kotlin.collections.plusAssign' call
    strips.l(n);
  }
}
function GuillotineSheet$sequence$visit$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.wd_1;
  var tmp$ret$2 = b.wd_1;
  return compareValues(tmp, tmp$ret$2);
}
function GuillotineSheet$sequence$visit$lambda_0($alongY, this$0) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = $alongY ? this$0.gd_1.m(a).jd_1 : this$0.gd_1.m(a).id_1;
    var tmp$ret$2 = $alongY ? this$0.gd_1.m(b).jd_1 : this$0.gd_1.m(b).id_1;
    return compareValues(tmp, tmp$ret$2);
  };
}
function sequence$visit(byNode, this$0, out, node, stage) {
  var tmp0_safe_receiver = byNode.a1(node);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.vd_1;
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
    var tmp$ret$1 = new sam$kotlin_Comparator$0_1(tmp_0);
    sortWith_0(group, tmp$ret$1);
  }
  var rect = this$0.gd_1.m(node);
  var alongY = direction.equals(CutDirection_ALONG_LENGTH_getInstance());
  var axisOrigin = alongY ? this$0.ad_1 : this$0.zc_1;
  var otherOrigin = alongY ? this$0.zc_1 : this$0.ad_1;
  var start = alongY ? rect.jd_1 : rect.id_1;
  var end = start + (alongY ? rect.ld_1 : rect.kd_1);
  var _iterator__ex2g4s = group.e();
  while (_iterator__ex2g4s.f()) {
    var c = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Cut(out.h() + 1 | 0, direction, axisOrigin + c.wd_1 - this$0.yc_1 / 2, otherOrigin + c.xd_1, otherOrigin + c.yd_1 - this$0.yc_1, stage, axisOrigin + start, axisOrigin + end - this$0.yc_1, c.wd_1 - this$0.yc_1 - start);
    out.l(element);
    start = c.wd_1;
  }
  // Inline function 'kotlin.collections.sortBy' call
  if (strips.h() > 1) {
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_1 = GuillotineSheet$sequence$visit$lambda_0(alongY, this$0);
    var tmp$ret$4 = new sam$kotlin_Comparator$0_1(tmp_1);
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
  this.wc_1 = stock;
  this.xc_1 = settings;
  this.yc_1 = this.xc_1.nd_1;
  this.zc_1 = this.xc_1.od_1.ge_1;
  this.ad_1 = this.xc_1.od_1.ie_1;
  this.bd_1 = this.wc_1.e9_1 - this.xc_1.od_1.ge_1 - this.xc_1.od_1.he_1 + this.yc_1;
  this.cd_1 = this.wc_1.f9_1 - this.xc_1.od_1.ie_1 - this.xc_1.od_1.je_1 + this.yc_1;
  this.dd_1 = ArrayList_init_$Create$();
  this.ed_1 = ArrayList_init_$Create$();
  this.fd_1 = ArrayList_init_$Create$();
  this.gd_1 = ArrayList_init_$Create$();
  this.hd_1 = 0.0;
  var root = node(this, 0.0, 0.0, this.bd_1, this.cd_1);
  if (this.bd_1 > this.yc_1 + 1.0E-6 && this.cd_1 > this.yc_1 + 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.dd_1.l(root);
  }
}
protoOf(GuillotineSheet).ke = function () {
  return this.ed_1.h();
};
protoOf(GuillotineSheet).le = function (part) {
  return !(part.d8_1.equals(Grain_ALONG_LENGTH_getInstance()) && this.wc_1.i9_1.equals(Grain_ALONG_LENGTH_getInstance()));
};
protoOf(GuillotineSheet).me = function (part) {
  var tmp0_elvis_lhs = firstOrNull(this.dd_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var r = tmp;
  var w = part.z7_1 + this.yc_1;
  var h = part.a8_1 + this.yc_1;
  if (w <= r.kd_1 + 1.0E-6 && h <= r.ld_1 + 1.0E-6)
    return true;
  return this.le(part) && h <= r.kd_1 + 1.0E-6 && w <= r.ld_1 + 1.0E-6;
};
protoOf(GuillotineSheet).ne = function (part, choice, split) {
  var pw = part.z7_1 + this.yc_1;
  var ph = part.a8_1 + this.yc_1;
  var tmp;
  if (this.le(part)) {
    // Inline function 'kotlin.math.abs' call
    var x = part.z7_1 - part.a8_1;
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
  var last = this.dd_1.h() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var r = this.dd_1.m(i);
      var indexedObject = rotatable ? Companion_getInstance_9().ce_1 : Companion_getInstance_9().de_1;
      var inductionVariable_0 = 0;
      var last_0 = indexedObject.length;
      $l$loop: while (inductionVariable_0 < last_0) {
        var rotated = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var w = rotated ? ph : pw;
        var h = rotated ? pw : ph;
        if (w > r.kd_1 + 1.0E-6 || h > r.ld_1 + 1.0E-6)
          continue $l$loop;
        var lw = r.kd_1 - w;
        var lh = r.ld_1 - h;
        var s1;
        var s2;
        switch (choice.e1_1) {
          case 0:
            s1 = r.kd_1 * r.ld_1 - w * h;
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
            s1 = r.jd_1;
            s2 = r.id_1;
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
  var r_0 = this.dd_1.w1(bestIndex);
  var w_0 = bestRotated ? ph : pw;
  var h_0 = bestRotated ? pw : ph;
  var x_0 = this.zc_1 + r_0.id_1;
  var y = this.ad_1 + r_0.jd_1;
  var tmp0 = this.ed_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Placement(part.y7_1, part.c8_1, x_0, y, bestRotated ? part.a8_1 : part.z7_1, bestRotated ? part.z7_1 : part.a8_1, bestRotated, part.g8_1, part.h8_1, Shapes_instance.oe(part.i8_1, x_0, y, part.a8_1, bestRotated), part.j8_1, part.k8_1);
  tmp0.l(element);
  this.hd_1 = this.hd_1 + part.z7_1 * part.a8_1;
  splitFree(this, r_0, w_0, h_0, split);
  return true;
};
protoOf(GuillotineSheet).pe = function () {
  var tmp = asSequence(this.dd_1);
  var tmp_0 = map(tmp, GuillotineSheet$toLayout$lambda(this));
  // Inline function 'kotlin.sequences.sortedByDescending' call
  var this_0 = filter(tmp_0, GuillotineSheet$toLayout$lambda_0(this));
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = GuillotineSheet$toLayout$lambda_1;
  var tmp$ret$1 = new sam$kotlin_Comparator$0_0(tmp_1);
  var tmp$ret$0 = sortedWith_0(this_0, tmp$ret$1);
  var offcuts = toList_1(tmp$ret$0);
  return new SheetLayout(this.wc_1, toList_0(this.ed_1), sequence(this), offcuts);
};
function FreeRect(x, y, w, h, node) {
  this.id_1 = x;
  this.jd_1 = y;
  this.kd_1 = w;
  this.ld_1 = h;
  this.md_1 = node;
}
protoOf(FreeRect).toString = function () {
  return 'FreeRect(x=' + this.id_1 + ', y=' + this.jd_1 + ', w=' + this.kd_1 + ', h=' + this.ld_1 + ', node=' + this.md_1 + ')';
};
protoOf(FreeRect).hashCode = function () {
  var result = getNumberHashCode(this.id_1);
  result = imul_0(result, 31) + getNumberHashCode(this.jd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.kd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ld_1) | 0;
  result = imul_0(result, 31) + this.md_1 | 0;
  return result;
};
protoOf(FreeRect).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof FreeRect))
    return false;
  if (!equals(this.id_1, other.id_1))
    return false;
  if (!equals(this.jd_1, other.jd_1))
    return false;
  if (!equals(this.kd_1, other.kd_1))
    return false;
  if (!equals(this.ld_1, other.ld_1))
    return false;
  if (!(this.md_1 === other.md_1))
    return false;
  return true;
};
function RawCut(direction, boundary, from, to, node, near, rest) {
  this.vd_1 = direction;
  this.wd_1 = boundary;
  this.xd_1 = from;
  this.yd_1 = to;
  this.zd_1 = node;
  this.ae_1 = near;
  this.be_1 = rest;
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
  this.wa_1 = id;
  this.xa_1 = length;
  this.ya_1 = quantity;
  this.za_1 = costPerBar;
  this.ab_1 = isOffcut;
  this.bb_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.xa_1 > 0)) {
    var message = 'Boy pozitif olmal\u0131: ' + this.wa_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.ya_1 == null || this.ya_1 >= 0)) {
    var message_0 = 'Adet negatif olamaz: ' + this.wa_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(BarStock).qe = function (id, length, quantity, costPerBar, isOffcut, material) {
  return new BarStock(id, length, quantity, costPerBar, isOffcut, material);
};
protoOf(BarStock).re = function (id, length, quantity, costPerBar, isOffcut, material, $super) {
  id = id === VOID ? this.wa_1 : id;
  length = length === VOID ? this.xa_1 : length;
  quantity = quantity === VOID ? this.ya_1 : quantity;
  costPerBar = costPerBar === VOID ? this.za_1 : costPerBar;
  isOffcut = isOffcut === VOID ? this.ab_1 : isOffcut;
  material = material === VOID ? this.bb_1 : material;
  return $super === VOID ? this.qe(id, length, quantity, costPerBar, isOffcut, material) : $super.qe.call(this, id, length, quantity, costPerBar, isOffcut, material);
};
protoOf(BarStock).toString = function () {
  return 'BarStock(id=' + this.wa_1 + ', length=' + this.xa_1 + ', quantity=' + this.ya_1 + ', costPerBar=' + this.za_1 + ', isOffcut=' + this.ab_1 + ', material=' + this.bb_1 + ')';
};
protoOf(BarStock).hashCode = function () {
  var result = getStringHashCode(this.wa_1);
  result = imul_0(result, 31) + getNumberHashCode(this.xa_1) | 0;
  result = imul_0(result, 31) + (this.ya_1 == null ? 0 : this.ya_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.za_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.ab_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.bb_1) | 0;
  return result;
};
protoOf(BarStock).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarStock))
    return false;
  if (!(this.wa_1 === other.wa_1))
    return false;
  if (!equals(this.xa_1, other.xa_1))
    return false;
  if (!(this.ya_1 == other.ya_1))
    return false;
  if (!equals(this.za_1, other.za_1))
    return false;
  if (!(this.ab_1 === other.ab_1))
    return false;
  if (!(this.bb_1 === other.bb_1))
    return false;
  return true;
};
function LinearPart(id, length, quantity, label, material) {
  quantity = quantity === VOID ? 1 : quantity;
  label = label === VOID ? id : label;
  material = material === VOID ? null : material;
  this.ma_1 = id;
  this.na_1 = length;
  this.oa_1 = quantity;
  this.pa_1 = label;
  this.qa_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.na_1 > 0)) {
    var message = 'Par\xE7a boyu pozitif olmal\u0131: ' + this.ma_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.oa_1 >= 0)) {
    var message_0 = 'Par\xE7a adedi negatif olamaz: ' + this.ma_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(LinearPart).toString = function () {
  return 'LinearPart(id=' + this.ma_1 + ', length=' + this.na_1 + ', quantity=' + this.oa_1 + ', label=' + this.pa_1 + ', material=' + this.qa_1 + ')';
};
protoOf(LinearPart).hashCode = function () {
  var result = getStringHashCode(this.ma_1);
  result = imul_0(result, 31) + getNumberHashCode(this.na_1) | 0;
  result = imul_0(result, 31) + this.oa_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.pa_1) | 0;
  result = imul_0(result, 31) + (this.qa_1 == null ? 0 : getStringHashCode(this.qa_1)) | 0;
  return result;
};
protoOf(LinearPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearPart))
    return false;
  if (!(this.ma_1 === other.ma_1))
    return false;
  if (!equals(this.na_1, other.na_1))
    return false;
  if (!(this.oa_1 === other.oa_1))
    return false;
  if (!(this.pa_1 === other.pa_1))
    return false;
  if (!(this.qa_1 == other.qa_1))
    return false;
  return true;
};
function LinearSettings(kerf, trimStart, trimEnd, minOffcutLength) {
  kerf = kerf === VOID ? 3.0 : kerf;
  trimStart = trimStart === VOID ? 0.0 : trimStart;
  trimEnd = trimEnd === VOID ? 0.0 : trimEnd;
  minOffcutLength = minOffcutLength === VOID ? 300.0 : minOffcutLength;
  this.se_1 = kerf;
  this.te_1 = trimStart;
  this.ue_1 = trimEnd;
  this.ve_1 = minOffcutLength;
  // Inline function 'kotlin.require' call
  if (!(this.se_1 >= 0 && this.te_1 >= 0 && this.ue_1 >= 0)) {
    var message = 'Paylar negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(LinearSettings).toString = function () {
  return 'LinearSettings(kerf=' + this.se_1 + ', trimStart=' + this.te_1 + ', trimEnd=' + this.ue_1 + ', minOffcutLength=' + this.ve_1 + ')';
};
protoOf(LinearSettings).hashCode = function () {
  var result = getNumberHashCode(this.se_1);
  result = imul_0(result, 31) + getNumberHashCode(this.te_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ue_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ve_1) | 0;
  return result;
};
protoOf(LinearSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearSettings))
    return false;
  if (!equals(this.se_1, other.se_1))
    return false;
  if (!equals(this.te_1, other.te_1))
    return false;
  if (!equals(this.ue_1, other.ue_1))
    return false;
  if (!equals(this.ve_1, other.ve_1))
    return false;
  return true;
};
function BarPiece(partId, label, start, length) {
  this.hb_1 = partId;
  this.ib_1 = label;
  this.jb_1 = start;
  this.kb_1 = length;
}
protoOf(BarPiece).toString = function () {
  return 'BarPiece(partId=' + this.hb_1 + ', label=' + this.ib_1 + ', start=' + this.jb_1 + ', length=' + this.kb_1 + ')';
};
protoOf(BarPiece).hashCode = function () {
  var result = getStringHashCode(this.hb_1);
  result = imul_0(result, 31) + getStringHashCode(this.ib_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.jb_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.kb_1) | 0;
  return result;
};
protoOf(BarPiece).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarPiece))
    return false;
  if (!(this.hb_1 === other.hb_1))
    return false;
  if (!(this.ib_1 === other.ib_1))
    return false;
  if (!equals(this.jb_1, other.jb_1))
    return false;
  if (!equals(this.kb_1, other.kb_1))
    return false;
  return true;
};
function BarLayout(stock, pieces, cutPositions, leftover, reusableOffcut) {
  this.cb_1 = stock;
  this.db_1 = pieces;
  this.eb_1 = cutPositions;
  this.fb_1 = leftover;
  this.gb_1 = reusableOffcut;
}
protoOf(BarLayout).va = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.db_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.kb_1;
  }
  return sum;
};
protoOf(BarLayout).p8 = function () {
  return this.va() / this.cb_1.xa_1;
};
protoOf(BarLayout).toString = function () {
  return 'BarLayout(stock=' + this.cb_1.toString() + ', pieces=' + toString_1(this.db_1) + ', cutPositions=' + toString_1(this.eb_1) + ', leftover=' + this.fb_1 + ', reusableOffcut=' + this.gb_1 + ')';
};
protoOf(BarLayout).hashCode = function () {
  var result = this.cb_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.db_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.eb_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fb_1) | 0;
  result = imul_0(result, 31) + (this.gb_1 == null ? 0 : getNumberHashCode(this.gb_1)) | 0;
  return result;
};
protoOf(BarLayout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BarLayout))
    return false;
  if (!this.cb_1.equals(other.cb_1))
    return false;
  if (!equals(this.db_1, other.db_1))
    return false;
  if (!equals(this.eb_1, other.eb_1))
    return false;
  if (!equals(this.fb_1, other.fb_1))
    return false;
  if (!equals(this.gb_1, other.gb_1))
    return false;
  return true;
};
function LinearResult(bars, unplaced) {
  this.ra_1 = bars;
  this.sa_1 = unplaced;
}
protoOf(LinearResult).ta = function () {
  return this.ra_1.h();
};
protoOf(LinearResult).ua = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ra_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.cb_1.xa_1;
  }
  return sum;
};
protoOf(LinearResult).va = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ra_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.va();
  }
  return sum;
};
protoOf(LinearResult).p8 = function () {
  return this.ua() > 0 ? this.va() / this.ua() : 0.0;
};
protoOf(LinearResult).toString = function () {
  return 'LinearResult(bars=' + toString_1(this.ra_1) + ', unplaced=' + toString_1(this.sa_1) + ')';
};
protoOf(LinearResult).hashCode = function () {
  var result = hashCode_0(this.ra_1);
  result = imul_0(result, 31) + hashCode_0(this.sa_1) | 0;
  return result;
};
protoOf(LinearResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LinearResult))
    return false;
  if (!equals(this.ra_1, other.ra_1))
    return false;
  if (!equals(this.sa_1, other.sa_1))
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
    if (element.ya_1 == null || element.ya_1 > 0) {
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
    if (element_0.oa_1 > 0 && element_0.na_1 + settings.se_1 > longest + 1.0E-6) {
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
    if (element_1.oa_1 > 0 && !tooLong.u(element_1)) {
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
    var tmp$ret$15 = new UnplacedPart(item.ma_1, item.pa_1, item.oa_1, UnplacedReason_TOO_LARGE_getInstance());
    destination_2.l(tmp$ret$15);
  }
  var tmp = destination_2;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = chosen.xe_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination_3 = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_3 = tmp0.c1().e();
  while (_iterator__ex2g4s_3.f()) {
    var element_2 = _iterator__ex2g4s_3.g();
    if (element_2.x() > 0) {
      destination_3.g2(element_2.w(), element_2.x());
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(destination_3.h());
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s_4 = destination_3.c1().e();
  while (_iterator__ex2g4s_4.f()) {
    var item_0 = _iterator__ex2g4s_4.g();
    // Inline function 'kotlin.collections.component1' call
    var part = item_0.w();
    // Inline function 'kotlin.collections.component2' call
    var count = item_0.x();
    var tmp$ret$23 = new UnplacedPart(part.ma_1, part.pa_1, count, UnplacedReason_NO_STOCK_LEFT_getInstance());
    destination_4.l(tmp$ret$23);
  }
  var unplaced = plus(tmp, destination_4);
  // Inline function 'kotlin.collections.map' call
  var this_0 = chosen.we_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s_5 = this_0.e();
  while (_iterator__ex2g4s_5.f()) {
    var item_1 = _iterator__ex2g4s_5.g();
    var tmp$ret$28 = layout(LinearOptimizer_instance, item_1.p7_1, item_1.q7_1, settings);
    destination_5.l(tmp$ret$28);
  }
  return new LinearResult(destination_5, unplaced);
}
function capacity($this, stock, s) {
  return stock.xa_1 - s.te_1 - s.ue_1 + s.se_1;
}
function Run(bars, remaining) {
  this.we_1 = bars;
  this.xe_1 = remaining;
}
function stockOrder($this, stocks) {
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = LinearOptimizer$stockOrder$lambda;
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_3(tmp);
  var tmp_0 = LinearOptimizer$stockOrder$lambda_0(this_0);
  // Inline function 'kotlin.comparisons.thenBy' call
  var this_1 = new sam$kotlin_Comparator$0_3(tmp_0);
  var tmp_1 = LinearOptimizer$stockOrder$lambda_1(this_1);
  var tmp$ret$2 = new sam$kotlin_Comparator$0_3(tmp_1);
  return sortedWith(stocks, tmp$ret$2);
}
function runBestFill($this, stocks, parts, s) {
  // Inline function 'kotlin.apply' call
  var this_0 = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = parts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    this_0.g2(element, element.oa_1);
  }
  var remaining = this_0;
  // Inline function 'kotlin.apply' call
  var this_1 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = stocks.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    this_1.g2(element_0.wa_1, element_0.ya_1);
  }
  var counts = this_1;
  var bars = ArrayList_init_$Create$();
  $l$loop_2: while (true) {
    var tmp0 = remaining.b1();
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
      var left = counts.a1(stock.wa_1);
      if (!(left == null) && left <= 0)
        continue $l$loop_1;
      var chosen = fillBar($this, capacity($this, stock, s), remaining, s.se_1);
      if (chosen.n())
        continue $l$loop_1;
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var _iterator__ex2g4s_3 = chosen.e();
      while (_iterator__ex2g4s_3.f()) {
        var element_2 = _iterator__ex2g4s_3.g();
        var tmp_0 = sum;
        sum = tmp_0 + element_2.na_1;
      }
      var used = sum;
      var current = best;
      var better = current == null ? true : !(current.p7_1.ab_1 === stock.ab_1) ? stock.ab_1 : used / stock.xa_1 > bestUsed / current.p7_1.xa_1 + 1.0E-6;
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
    var tmp1_safe_receiver = counts.a1(pick.p7_1.wa_1);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp2 = pick.p7_1.wa_1;
      // Inline function 'kotlin.collections.set' call
      var value = tmp1_safe_receiver - 1 | 0;
      counts.g2(tmp2, value);
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_4 = pick.q7_1.e();
    while (_iterator__ex2g4s_4.f()) {
      var element_3 = _iterator__ex2g4s_4.g();
      // Inline function 'kotlin.collections.set' call
      var value_0 = getValue(remaining, element_3) - 1 | 0;
      remaining.g2(element_3, value_0);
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
  var _iterator__ex2g4s = remaining.c1().e();
  $l$loop_0: while (_iterator__ex2g4s.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.component1' call
    var part = _destruct__k2r9zo.w();
    // Inline function 'kotlin.collections.component2' call
    var count = _destruct__k2r9zo.x();
    if (count <= 0)
      continue $l$loop_0;
    // Inline function 'kotlin.math.ceil' call
    var x_0 = (part.na_1 + kerf) * 10.0 - 1.0E-6;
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
  var last = groups.h() - 1 | 0;
  if (inductionVariable <= last)
    $l$loop_1: do {
      var g = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var w_0 = weights.m(g);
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
    var _destruct__k2r9zo_0 = groups.m(via[c_0]);
    var part_0 = _destruct__k2r9zo_0.r7();
    var take_0 = _destruct__k2r9zo_0.s7();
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
  var tmp$ret$15 = new sam$kotlin_Comparator$0_4(tmp_5);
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
    var size = element.oa_1;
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
  var tmp$ret$9 = new sam$kotlin_Comparator$0_5(tmp);
  var instances = sortedWith(destination, tmp$ret$9);
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = stocks.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    this_0.g2(element_0.wa_1, element_0.ya_1);
  }
  var counts = this_0;
  var open = ArrayList_init_$Create$();
  var remaining = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_1 = instances.e();
  $l$loop_0: while (_iterator__ex2g4s_1.f()) {
    var part = _iterator__ex2g4s_1.g();
    var need = part.na_1 + s.se_1;
    var tmp$ret$14;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_2 = open.e();
      while (_iterator__ex2g4s_2.f()) {
        var element_1 = _iterator__ex2g4s_2.g();
        if (element_1.v7_1[0] + 1.0E-6 >= need) {
          tmp$ret$14 = element_1;
          break $l$block;
        }
      }
      tmp$ret$14 = null;
    }
    var bar = tmp$ret$14;
    if (!(bar == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      bar.u7_1.l(part);
      var _array__4zh2yp = bar.v7_1;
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
        var left = counts.a1(element_2.wa_1);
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
      remaining.g2(part, value);
      continue $l$loop_0;
    }
    var tmp1_safe_receiver = counts.a1(stock.wa_1);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp2 = stock.wa_1;
      // Inline function 'kotlin.collections.set' call
      var value_0 = tmp1_safe_receiver - 1 | 0;
      counts.g2(tmp2, value_0);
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
    var tmp$ret$27 = to(item.t7_1, toList_0(item.u7_1));
    destination_0.l(tmp$ret$27);
  }
  return new Run(destination_0, remaining);
}
function compare_0($this, a, b, stocks) {
  var ua = sum(a.xe_1.b1());
  var ub = sum(b.xe_1.b1());
  if (!(ua === ub))
    return compareTo(ua, ub);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = stocks.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.ab_1) {
      destination.l(element);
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
      var _iterator__ex2g4s_0 = destination.e();
      while (_iterator__ex2g4s_0.f()) {
        var element_0 = _iterator__ex2g4s_0.g();
        if (!(element_0.za_1 > 0)) {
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
  var pos = s.te_1;
  if (s.te_1 > 1.0E-6) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element = s.te_1 - s.se_1 / 2;
    cuts.l(element);
  }
  var usableEnd = stock.xa_1 - s.ue_1;
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = LinearOptimizer$layout$lambda;
  var tmp$ret$2 = new sam$kotlin_Comparator$0_6(tmp);
  var _iterator__ex2g4s = sortedWith(parts, tmp$ret$2).e();
  while (_iterator__ex2g4s.f()) {
    var part = _iterator__ex2g4s.g();
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = new BarPiece(part.ma_1, part.pa_1, pos, part.na_1);
    pieces.l(element_0);
    pos = pos + part.na_1;
    if (usableEnd - pos > 1.0E-6) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = pos + s.se_1 / 2;
      cuts.l(element_1);
    }
    pos = pos + s.se_1;
  }
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = stock.xa_1 - s.ue_1 - pos;
  var leftover = Math.max(0.0, b);
  // Inline function 'kotlin.takeIf' call
  var tmp_0;
  if (leftover + 1.0E-6 >= s.ve_1) {
    tmp_0 = leftover;
  } else {
    tmp_0 = null;
  }
  var reusable = tmp_0;
  return new BarLayout(stock, pieces, cuts, leftover, reusable);
}
function sam$kotlin_Comparator$0_2(function_0) {
  this.ye_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_2).t5 = function (a, b) {
  return this.ye_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).n1 = function () {
  return this.ye_1;
};
protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sam$kotlin_Comparator$0_3(function_0) {
  this.ze_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_3).t5 = function (a, b) {
  return this.ze_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).n1 = function () {
  return this.ze_1;
};
protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sam$kotlin_Comparator$0_4(function_0) {
  this.af_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_4).t5 = function (a, b) {
  return this.af_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).n1 = function () {
  return this.af_1;
};
protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sam$kotlin_Comparator$0_5(function_0) {
  this.bf_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_5).t5 = function (a, b) {
  return this.bf_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).n1 = function () {
  return this.bf_1;
};
protoOf(sam$kotlin_Comparator$0_5).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sam$kotlin_Comparator$0_6(function_0) {
  this.cf_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_6).t5 = function (a, b) {
  return this.cf_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).n1 = function () {
  return this.cf_1;
};
protoOf(sam$kotlin_Comparator$0_6).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function LinearOptimizer$optimize$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.w() == null;
  var tmp$ret$2 = b.w() == null;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer$stockOrder$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.ab_1;
  var tmp$ret$2 = a.ab_1;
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
      var tmp_0 = b.xa_1;
      var tmp$ret$2 = a.xa_1;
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
      var tmp_0 = a.wa_1;
      var tmp$ret$2 = b.wa_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function LinearOptimizer$fillBar$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.na_1;
  var tmp$ret$2 = a.na_1;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer$runFirstFitDecreasing$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.na_1;
  var tmp$ret$2 = a.na_1;
  return compareValues(tmp, tmp$ret$2);
}
function compare$material(costMode, r) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = r.we_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    var st = element.r7();
    sum = tmp + (costMode ? st.za_1 : st.ab_1 ? 0.0 : st.xa_1);
  }
  return sum;
}
function compare$longestLeftover(r) {
  var tmp0 = r.we_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = tmp0.e();
    if (!iterator.f()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var destruct = iterator.g();
    var st = destruct.r7();
    var ps = destruct.s7();
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = ps.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      var tmp = sum;
      sum = tmp + element.na_1;
    }
    var tmp$ret$2 = sum;
    var maxValue = st.xa_1 - tmp$ret$2;
    while (iterator.f()) {
      var destruct_0 = iterator.g();
      var st_0 = destruct_0.r7();
      var ps_0 = destruct_0.s7();
      // Inline function 'kotlin.collections.sumOf' call
      var sum_0 = 0;
      var _iterator__ex2g4s_0 = ps_0.e();
      while (_iterator__ex2g4s_0.f()) {
        var element_0 = _iterator__ex2g4s_0.g();
        var tmp_0 = sum_0;
        sum_0 = tmp_0 + element_0.na_1;
      }
      var tmp$ret$5 = sum_0;
      var v = st_0.xa_1 - tmp$ret$5;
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
  var tmp = b.na_1;
  var tmp$ret$2 = a.na_1;
  return compareValues(tmp, tmp$ret$2);
}
function LinearOptimizer() {
  this.ka_1 = 10.0;
}
protoOf(LinearOptimizer).la = function (stocks, parts, settings) {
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
    var _iterator__ex2g4s = parts.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (!(element.qa_1 == null)) {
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
    this_0.g2(element_0.wa_1, element_0.ya_1);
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
    var key = element_1.qa_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp_0;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.g2(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    var list = tmp_0;
    list.l(element_1);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  var this_1 = destination.c1();
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = LinearOptimizer$optimize$lambda;
  var tmp$ret$12 = new sam$kotlin_Comparator$0_2(tmp_1);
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
      if (material == null || element_2.bb_1 === material) {
        destination_0.l(element_2);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_4 = destination_0.e();
    while (_iterator__ex2g4s_4.f()) {
      var item = _iterator__ex2g4s_4.g();
      var tmp$ret$20 = item.re(VOID, VOID, left.a1(item.wa_1));
      destination_1.l(tmp$ret$20);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_1.e();
    while (_iterator__ex2g4s_5.f()) {
      var element_3 = _iterator__ex2g4s_5.g();
      if (element_3.ya_1 == null || element_3.ya_1 > 0) {
        destination_2.l(element_3);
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
        var _iterator__ex2g4s_6 = stocks.e();
        while (_iterator__ex2g4s_6.f()) {
          var element_4 = _iterator__ex2g4s_6.g();
          if (material == null || element_4.bb_1 === material) {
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
        if (element_5.oa_1 > 0) {
          destination_3.l(element_5);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_3, 10));
      var _iterator__ex2g4s_8 = destination_3.e();
      while (_iterator__ex2g4s_8.f()) {
        var item_0 = _iterator__ex2g4s_8.g();
        var tmp$ret$31 = new UnplacedPart(item_0.ma_1, item_0.pa_1, item_0.oa_1, reason);
        destination_4.l(tmp$ret$31);
      }
      // Inline function 'kotlin.collections.plusAssign' call
      addAll(unplaced, destination_4);
      continue $l$loop;
    }
    var result = optimizeGroup(this, candidates, group, settings);
    var _iterator__ex2g4s_9 = result.ra_1.e();
    while (_iterator__ex2g4s_9.f()) {
      var bar = _iterator__ex2g4s_9.g();
      var tmp0_safe_receiver = left.a1(bar.cb_1.wa_1);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp2 = bar.cb_1.wa_1;
        // Inline function 'kotlin.collections.set' call
        var value_0 = tmp0_safe_receiver - 1 | 0;
        left.g2(tmp2, value_0);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var elements = result.ra_1;
    addAll(bars, elements);
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_0 = result.sa_1;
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
  this.df_1 = new Edges();
  this.ef_1 = new Edges(true, true, true, true);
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
  this.ff_1 = length1;
  this.gf_1 = length2;
  this.hf_1 = width1;
  this.if_1 = width2;
}
protoOf(Edges).jf = function () {
  return (this.ff_1 ? 1 : 0) + (this.gf_1 ? 1 : 0) | 0;
};
protoOf(Edges).kf = function () {
  return (this.hf_1 ? 1 : 0) + (this.if_1 ? 1 : 0) | 0;
};
protoOf(Edges).lf = function () {
  return this.jf() + this.kf() | 0;
};
protoOf(Edges).toString = function () {
  return 'Edges(length1=' + this.ff_1 + ', length2=' + this.gf_1 + ', width1=' + this.hf_1 + ', width2=' + this.if_1 + ')';
};
protoOf(Edges).hashCode = function () {
  var result = getBooleanHashCode(this.ff_1);
  result = imul_0(result, 31) + getBooleanHashCode(this.gf_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.hf_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.if_1) | 0;
  return result;
};
protoOf(Edges).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Edges))
    return false;
  if (!(this.ff_1 === other.ff_1))
    return false;
  if (!(this.gf_1 === other.gf_1))
    return false;
  if (!(this.hf_1 === other.hf_1))
    return false;
  if (!(this.if_1 === other.if_1))
    return false;
  return true;
};
function SheetStock(id, length, width, quantity, costPerSheet, grain, isOffcut, material) {
  quantity = quantity === VOID ? null : quantity;
  costPerSheet = costPerSheet === VOID ? 0.0 : costPerSheet;
  grain = grain === VOID ? Grain_NONE_getInstance() : grain;
  isOffcut = isOffcut === VOID ? false : isOffcut;
  material = material === VOID ? '' : material;
  this.d9_1 = id;
  this.e9_1 = length;
  this.f9_1 = width;
  this.g9_1 = quantity;
  this.h9_1 = costPerSheet;
  this.i9_1 = grain;
  this.j9_1 = isOffcut;
  this.k9_1 = material;
  // Inline function 'kotlin.require' call
  if (!(this.e9_1 > 0 && this.f9_1 > 0)) {
    var message = 'Levha \xF6l\xE7\xFCleri pozitif olmal\u0131: ' + this.d9_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.g9_1 == null || this.g9_1 >= 0)) {
    var message_0 = 'Levha adedi negatif olamaz: ' + this.d9_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(SheetStock).mf = function (id, length, width, quantity, costPerSheet, grain, isOffcut, material) {
  return new SheetStock(id, length, width, quantity, costPerSheet, grain, isOffcut, material);
};
protoOf(SheetStock).nf = function (id, length, width, quantity, costPerSheet, grain, isOffcut, material, $super) {
  id = id === VOID ? this.d9_1 : id;
  length = length === VOID ? this.e9_1 : length;
  width = width === VOID ? this.f9_1 : width;
  quantity = quantity === VOID ? this.g9_1 : quantity;
  costPerSheet = costPerSheet === VOID ? this.h9_1 : costPerSheet;
  grain = grain === VOID ? this.i9_1 : grain;
  isOffcut = isOffcut === VOID ? this.j9_1 : isOffcut;
  material = material === VOID ? this.k9_1 : material;
  return $super === VOID ? this.mf(id, length, width, quantity, costPerSheet, grain, isOffcut, material) : $super.mf.call(this, id, length, width, quantity, costPerSheet, grain, isOffcut, material);
};
protoOf(SheetStock).toString = function () {
  return 'SheetStock(id=' + this.d9_1 + ', length=' + this.e9_1 + ', width=' + this.f9_1 + ', quantity=' + this.g9_1 + ', costPerSheet=' + this.h9_1 + ', grain=' + this.i9_1.toString() + ', isOffcut=' + this.j9_1 + ', material=' + this.k9_1 + ')';
};
protoOf(SheetStock).hashCode = function () {
  var result = getStringHashCode(this.d9_1);
  result = imul_0(result, 31) + getNumberHashCode(this.e9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.f9_1) | 0;
  result = imul_0(result, 31) + (this.g9_1 == null ? 0 : this.g9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.h9_1) | 0;
  result = imul_0(result, 31) + this.i9_1.hashCode() | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.j9_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.k9_1) | 0;
  return result;
};
protoOf(SheetStock).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof SheetStock))
    return false;
  if (!(this.d9_1 === other.d9_1))
    return false;
  if (!equals(this.e9_1, other.e9_1))
    return false;
  if (!equals(this.f9_1, other.f9_1))
    return false;
  if (!(this.g9_1 == other.g9_1))
    return false;
  if (!equals(this.h9_1, other.h9_1))
    return false;
  if (!this.i9_1.equals(other.i9_1))
    return false;
  if (!(this.j9_1 === other.j9_1))
    return false;
  if (!(this.k9_1 === other.k9_1))
    return false;
  return true;
};
function PanelPart(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) {
  quantity = quantity === VOID ? 1 : quantity;
  label = label === VOID ? id : label;
  grain = grain === VOID ? Grain_NONE_getInstance() : grain;
  edges = edges === VOID ? Companion_getInstance_10().df_1 : edges;
  material = material === VOID ? null : material;
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  pieces = pieces === VOID ? 1 : pieces;
  outlines = outlines === VOID ? emptyList() : outlines;
  shapeLength = shapeLength === VOID ? length : shapeLength;
  shapeWidth = shapeWidth === VOID ? width : shapeWidth;
  this.y7_1 = id;
  this.z7_1 = length;
  this.a8_1 = width;
  this.b8_1 = quantity;
  this.c8_1 = label;
  this.d8_1 = grain;
  this.e8_1 = edges;
  this.f8_1 = material;
  this.g8_1 = shape;
  this.h8_1 = pieces;
  this.i8_1 = outlines;
  this.j8_1 = shapeLength;
  this.k8_1 = shapeWidth;
  // Inline function 'kotlin.require' call
  if (!(this.z7_1 > 0 && this.a8_1 > 0)) {
    var message = 'Par\xE7a \xF6l\xE7\xFCleri pozitif olmal\u0131: ' + this.y7_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.b8_1 >= 0)) {
    var message_0 = 'Par\xE7a adedi negatif olamaz: ' + this.y7_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  // Inline function 'kotlin.require' call
  if (!(this.h8_1 >= 1)) {
    var message_1 = 'Taslaktan en az bir par\xE7a \xE7\u0131kmal\u0131: ' + this.y7_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_1));
  }
}
protoOf(PanelPart).of = function (id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) {
  return new PanelPart(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth);
};
protoOf(PanelPart).pf = function (id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth, $super) {
  id = id === VOID ? this.y7_1 : id;
  length = length === VOID ? this.z7_1 : length;
  width = width === VOID ? this.a8_1 : width;
  quantity = quantity === VOID ? this.b8_1 : quantity;
  label = label === VOID ? this.c8_1 : label;
  grain = grain === VOID ? this.d8_1 : grain;
  edges = edges === VOID ? this.e8_1 : edges;
  material = material === VOID ? this.f8_1 : material;
  shape = shape === VOID ? this.g8_1 : shape;
  pieces = pieces === VOID ? this.h8_1 : pieces;
  outlines = outlines === VOID ? this.i8_1 : outlines;
  shapeLength = shapeLength === VOID ? this.j8_1 : shapeLength;
  shapeWidth = shapeWidth === VOID ? this.k8_1 : shapeWidth;
  return $super === VOID ? this.of(id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth) : $super.of.call(this, id, length, width, quantity, label, grain, edges, material, shape, pieces, outlines, shapeLength, shapeWidth);
};
protoOf(PanelPart).toString = function () {
  return 'PanelPart(id=' + this.y7_1 + ', length=' + this.z7_1 + ', width=' + this.a8_1 + ', quantity=' + this.b8_1 + ', label=' + this.c8_1 + ', grain=' + this.d8_1.toString() + ', edges=' + this.e8_1.toString() + ', material=' + this.f8_1 + ', shape=' + this.g8_1.toString() + ', pieces=' + this.h8_1 + ', outlines=' + toString_1(this.i8_1) + ', shapeLength=' + this.j8_1 + ', shapeWidth=' + this.k8_1 + ')';
};
protoOf(PanelPart).hashCode = function () {
  var result = getStringHashCode(this.y7_1);
  result = imul_0(result, 31) + getNumberHashCode(this.z7_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.a8_1) | 0;
  result = imul_0(result, 31) + this.b8_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.c8_1) | 0;
  result = imul_0(result, 31) + this.d8_1.hashCode() | 0;
  result = imul_0(result, 31) + this.e8_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.f8_1 == null ? 0 : getStringHashCode(this.f8_1)) | 0;
  result = imul_0(result, 31) + this.g8_1.hashCode() | 0;
  result = imul_0(result, 31) + this.h8_1 | 0;
  result = imul_0(result, 31) + hashCode_0(this.i8_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.j8_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.k8_1) | 0;
  return result;
};
protoOf(PanelPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelPart))
    return false;
  if (!(this.y7_1 === other.y7_1))
    return false;
  if (!equals(this.z7_1, other.z7_1))
    return false;
  if (!equals(this.a8_1, other.a8_1))
    return false;
  if (!(this.b8_1 === other.b8_1))
    return false;
  if (!(this.c8_1 === other.c8_1))
    return false;
  if (!this.d8_1.equals(other.d8_1))
    return false;
  if (!this.e8_1.equals(other.e8_1))
    return false;
  if (!(this.f8_1 == other.f8_1))
    return false;
  if (!this.g8_1.equals(other.g8_1))
    return false;
  if (!(this.h8_1 === other.h8_1))
    return false;
  if (!equals(this.i8_1, other.i8_1))
    return false;
  if (!equals(this.j8_1, other.j8_1))
    return false;
  if (!equals(this.k8_1, other.k8_1))
    return false;
  return true;
};
function Companion_11() {
}
protoOf(Companion_11).w7 = function (value) {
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
  this.ge_1 = left;
  this.he_1 = right;
  this.ie_1 = top;
  this.je_1 = bottom;
}
protoOf(Trim).toString = function () {
  return 'Trim(left=' + this.ge_1 + ', right=' + this.he_1 + ', top=' + this.ie_1 + ', bottom=' + this.je_1 + ')';
};
protoOf(Trim).hashCode = function () {
  var result = getNumberHashCode(this.ge_1);
  result = imul_0(result, 31) + getNumberHashCode(this.he_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ie_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.je_1) | 0;
  return result;
};
protoOf(Trim).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Trim))
    return false;
  if (!equals(this.ge_1, other.ge_1))
    return false;
  if (!equals(this.he_1, other.he_1))
    return false;
  if (!equals(this.ie_1, other.ie_1))
    return false;
  if (!equals(this.je_1, other.je_1))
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
  this.nd_1 = kerf;
  this.od_1 = trim;
  this.pd_1 = minOffcutLength;
  this.qd_1 = minOffcutWidth;
  this.rd_1 = effort;
  this.sd_1 = seed;
  this.td_1 = firstCut;
  this.ud_1 = priority;
  // Inline function 'kotlin.require' call
  if (!(this.nd_1 >= 0)) {
    var message = 'Testere pay\u0131 negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(PanelSettings).qf = function (kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority) {
  return new PanelSettings(kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority);
};
protoOf(PanelSettings).rf = function (kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority, $super) {
  kerf = kerf === VOID ? this.nd_1 : kerf;
  trim = trim === VOID ? this.od_1 : trim;
  minOffcutLength = minOffcutLength === VOID ? this.pd_1 : minOffcutLength;
  minOffcutWidth = minOffcutWidth === VOID ? this.qd_1 : minOffcutWidth;
  effort = effort === VOID ? this.rd_1 : effort;
  seed = seed === VOID ? this.sd_1 : seed;
  firstCut = firstCut === VOID ? this.td_1 : firstCut;
  priority = priority === VOID ? this.ud_1 : priority;
  return $super === VOID ? this.qf(kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority) : $super.qf.call(this, kerf, trim, minOffcutLength, minOffcutWidth, effort, seed, firstCut, priority);
};
protoOf(PanelSettings).toString = function () {
  return 'PanelSettings(kerf=' + this.nd_1 + ', trim=' + this.od_1.toString() + ', minOffcutLength=' + this.pd_1 + ', minOffcutWidth=' + this.qd_1 + ', effort=' + this.rd_1.toString() + ', seed=' + this.sd_1.toString() + ', firstCut=' + toString_0(this.td_1) + ', priority=' + this.ud_1.toString() + ')';
};
protoOf(PanelSettings).hashCode = function () {
  var result = getNumberHashCode(this.nd_1);
  result = imul_0(result, 31) + this.od_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.pd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.qd_1) | 0;
  result = imul_0(result, 31) + this.rd_1.hashCode() | 0;
  result = imul_0(result, 31) + this.sd_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.td_1 == null ? 0 : this.td_1.hashCode()) | 0;
  result = imul_0(result, 31) + this.ud_1.hashCode() | 0;
  return result;
};
protoOf(PanelSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelSettings))
    return false;
  if (!equals(this.nd_1, other.nd_1))
    return false;
  if (!this.od_1.equals(other.od_1))
    return false;
  if (!equals(this.pd_1, other.pd_1))
    return false;
  if (!equals(this.qd_1, other.qd_1))
    return false;
  if (!this.rd_1.equals(other.rd_1))
    return false;
  if (!equalsLong(this.sd_1, other.sd_1))
    return false;
  if (!equals(this.td_1, other.td_1))
    return false;
  if (!this.ud_1.equals(other.ud_1))
    return false;
  return true;
};
function Placement(partId, label, x, y, length, width, rotated, shape, pieces, outlines, shapeLength, shapeWidth) {
  shape = shape === VOID ? PartShape_RECTANGLE_getInstance() : shape;
  pieces = pieces === VOID ? 1 : pieces;
  outlines = outlines === VOID ? emptyList() : outlines;
  shapeLength = shapeLength === VOID ? rotated ? width : length : shapeLength;
  shapeWidth = shapeWidth === VOID ? rotated ? length : width : shapeWidth;
  this.l9_1 = partId;
  this.m9_1 = label;
  this.n9_1 = x;
  this.o9_1 = y;
  this.p9_1 = length;
  this.q9_1 = width;
  this.r9_1 = rotated;
  this.s9_1 = shape;
  this.t9_1 = pieces;
  this.u9_1 = outlines;
  this.v9_1 = shapeLength;
  this.w9_1 = shapeWidth;
}
protoOf(Placement).toString = function () {
  return 'Placement(partId=' + this.l9_1 + ', label=' + this.m9_1 + ', x=' + this.n9_1 + ', y=' + this.o9_1 + ', length=' + this.p9_1 + ', width=' + this.q9_1 + ', rotated=' + this.r9_1 + ', shape=' + this.s9_1.toString() + ', pieces=' + this.t9_1 + ', outlines=' + toString_1(this.u9_1) + ', shapeLength=' + this.v9_1 + ', shapeWidth=' + this.w9_1 + ')';
};
protoOf(Placement).hashCode = function () {
  var result = getStringHashCode(this.l9_1);
  result = imul_0(result, 31) + getStringHashCode(this.m9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.n9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.o9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.p9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.q9_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.r9_1) | 0;
  result = imul_0(result, 31) + this.s9_1.hashCode() | 0;
  result = imul_0(result, 31) + this.t9_1 | 0;
  result = imul_0(result, 31) + hashCode_0(this.u9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.v9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.w9_1) | 0;
  return result;
};
protoOf(Placement).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Placement))
    return false;
  if (!(this.l9_1 === other.l9_1))
    return false;
  if (!(this.m9_1 === other.m9_1))
    return false;
  if (!equals(this.n9_1, other.n9_1))
    return false;
  if (!equals(this.o9_1, other.o9_1))
    return false;
  if (!equals(this.p9_1, other.p9_1))
    return false;
  if (!equals(this.q9_1, other.q9_1))
    return false;
  if (!(this.r9_1 === other.r9_1))
    return false;
  if (!this.s9_1.equals(other.s9_1))
    return false;
  if (!(this.t9_1 === other.t9_1))
    return false;
  if (!equals(this.u9_1, other.u9_1))
    return false;
  if (!equals(this.v9_1, other.v9_1))
    return false;
  if (!equals(this.w9_1, other.w9_1))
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
  this.x9_1 = order;
  this.y9_1 = direction;
  this.z9_1 = position;
  this.aa_1 = from;
  this.ba_1 = to;
  this.ca_1 = stage;
  this.da_1 = pieceStart;
  this.ea_1 = pieceEnd;
  this.fa_1 = strip;
}
protoOf(Cut).a = function () {
  return this.ba_1 - this.aa_1;
};
protoOf(Cut).toString = function () {
  return 'Cut(order=' + this.x9_1 + ', direction=' + this.y9_1.toString() + ', position=' + this.z9_1 + ', from=' + this.aa_1 + ', to=' + this.ba_1 + ', stage=' + this.ca_1 + ', pieceStart=' + this.da_1 + ', pieceEnd=' + this.ea_1 + ', strip=' + this.fa_1 + ')';
};
protoOf(Cut).hashCode = function () {
  var result = this.x9_1;
  result = imul_0(result, 31) + this.y9_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.z9_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.aa_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ba_1) | 0;
  result = imul_0(result, 31) + this.ca_1 | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.da_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ea_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fa_1) | 0;
  return result;
};
protoOf(Cut).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Cut))
    return false;
  if (!(this.x9_1 === other.x9_1))
    return false;
  if (!this.y9_1.equals(other.y9_1))
    return false;
  if (!equals(this.z9_1, other.z9_1))
    return false;
  if (!equals(this.aa_1, other.aa_1))
    return false;
  if (!equals(this.ba_1, other.ba_1))
    return false;
  if (!(this.ca_1 === other.ca_1))
    return false;
  if (!equals(this.da_1, other.da_1))
    return false;
  if (!equals(this.ea_1, other.ea_1))
    return false;
  if (!equals(this.fa_1, other.fa_1))
    return false;
  return true;
};
function Offcut(x, y, length, width) {
  this.t8_1 = x;
  this.u8_1 = y;
  this.v8_1 = length;
  this.w8_1 = width;
}
protoOf(Offcut).x8 = function () {
  return this.v8_1 * this.w8_1;
};
protoOf(Offcut).toString = function () {
  return 'Offcut(x=' + this.t8_1 + ', y=' + this.u8_1 + ', length=' + this.v8_1 + ', width=' + this.w8_1 + ')';
};
protoOf(Offcut).hashCode = function () {
  var result = getNumberHashCode(this.t8_1);
  result = imul_0(result, 31) + getNumberHashCode(this.u8_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.v8_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.w8_1) | 0;
  return result;
};
protoOf(Offcut).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Offcut))
    return false;
  if (!equals(this.t8_1, other.t8_1))
    return false;
  if (!equals(this.u8_1, other.u8_1))
    return false;
  if (!equals(this.v8_1, other.v8_1))
    return false;
  if (!equals(this.w8_1, other.w8_1))
    return false;
  return true;
};
function SheetLayout(stock, placements, cuts, offcuts) {
  this.y8_1 = stock;
  this.z8_1 = placements;
  this.a9_1 = cuts;
  this.b9_1 = offcuts;
}
protoOf(SheetLayout).x8 = function () {
  return this.y8_1.e9_1 * this.y8_1.f9_1;
};
protoOf(SheetLayout).r8 = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.z8_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + get_area(element);
  }
  return sum;
};
protoOf(SheetLayout).p8 = function () {
  return this.r8() / this.x8();
};
protoOf(SheetLayout).sf = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.a9_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.a();
  }
  return sum;
};
protoOf(SheetLayout).toString = function () {
  return 'SheetLayout(stock=' + this.y8_1.toString() + ', placements=' + toString_1(this.z8_1) + ', cuts=' + toString_1(this.a9_1) + ', offcuts=' + toString_1(this.b9_1) + ')';
};
protoOf(SheetLayout).hashCode = function () {
  var result = this.y8_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.z8_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.a9_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.b9_1) | 0;
  return result;
};
protoOf(SheetLayout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof SheetLayout))
    return false;
  if (!this.y8_1.equals(other.y8_1))
    return false;
  if (!equals(this.z8_1, other.z8_1))
    return false;
  if (!equals(this.a9_1, other.a9_1))
    return false;
  if (!equals(this.b9_1, other.b9_1))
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
  this.ga_1 = partId;
  this.ha_1 = label;
  this.ia_1 = count;
  this.ja_1 = reason;
}
protoOf(UnplacedPart).toString = function () {
  return 'UnplacedPart(partId=' + this.ga_1 + ', label=' + this.ha_1 + ', count=' + this.ia_1 + ', reason=' + this.ja_1.toString() + ')';
};
protoOf(UnplacedPart).hashCode = function () {
  var result = getStringHashCode(this.ga_1);
  result = imul_0(result, 31) + getStringHashCode(this.ha_1) | 0;
  result = imul_0(result, 31) + this.ia_1 | 0;
  result = imul_0(result, 31) + this.ja_1.hashCode() | 0;
  return result;
};
protoOf(UnplacedPart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof UnplacedPart))
    return false;
  if (!(this.ga_1 === other.ga_1))
    return false;
  if (!(this.ha_1 === other.ha_1))
    return false;
  if (!(this.ia_1 === other.ia_1))
    return false;
  if (!this.ja_1.equals(other.ja_1))
    return false;
  return true;
};
function PanelResult(sheets, unplaced, edgeBandingLength) {
  this.l8_1 = sheets;
  this.m8_1 = unplaced;
  this.n8_1 = edgeBandingLength;
}
protoOf(PanelResult).o8 = function () {
  return this.l8_1.h();
};
protoOf(PanelResult).q8 = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.l8_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.x8();
  }
  return sum;
};
protoOf(PanelResult).r8 = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.l8_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.r8();
  }
  return sum;
};
protoOf(PanelResult).p8 = function () {
  return this.q8() > 0 ? this.r8() / this.q8() : 0.0;
};
protoOf(PanelResult).c9 = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.l8_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.sf();
  }
  return sum;
};
protoOf(PanelResult).s8 = function () {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = this.l8_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var list = element.b9_1;
    addAll(destination, list);
  }
  return destination;
};
protoOf(PanelResult).toString = function () {
  return 'PanelResult(sheets=' + toString_1(this.l8_1) + ', unplaced=' + toString_1(this.m8_1) + ', edgeBandingLength=' + this.n8_1 + ')';
};
protoOf(PanelResult).hashCode = function () {
  var result = hashCode_0(this.l8_1);
  result = imul_0(result, 31) + hashCode_0(this.m8_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.n8_1) | 0;
  return result;
};
protoOf(PanelResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PanelResult))
    return false;
  if (!equals(this.l8_1, other.l8_1))
    return false;
  if (!equals(this.m8_1, other.m8_1))
    return false;
  if (!equals(this.n8_1, other.n8_1))
    return false;
  return true;
};
function EdgeBanding() {
}
protoOf(EdgeBanding).tf = function (parts, allowancePerEdge) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = parts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.b8_1 * (Shapes_instance.uf(element.g8_1, element.z7_1, element.a8_1, element.e8_1) + Shapes_instance.vf(element.g8_1, element.e8_1) * allowancePerEdge);
  }
  return sum;
};
protoOf(EdgeBanding).wf = function (parts, allowancePerEdge, $super) {
  allowancePerEdge = allowancePerEdge === VOID ? 0.0 : allowancePerEdge;
  return $super === VOID ? this.tf(parts, allowancePerEdge) : $super.tf.call(this, parts, allowancePerEdge);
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
    if (element.g9_1 == null || element.g9_1 > 0) {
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
    var list = tmp.xf(element_0, settings.nd_1, PanelOptimizer$optimizeGroup$lambda(probes));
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
        tmp_0 = probes.n();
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
        if (element_1.me(part)) {
          tmp$ret$9 = true;
          break $l$block_0;
        }
      }
      tmp$ret$9 = false;
    }
    var fits = tmp$ret$9;
    // Inline function 'kotlin.repeat' call
    var times = part.b8_1;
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
  var plan_0 = plan(settings.rd_1);
  var best = {_v: null};
  var judge = new Search(usableStocks, settings);
  var tmp_1;
  if (settings.td_1 == null) {
    tmp_1 = listOf_0([null, CutDirection_ALONG_LENGTH_getInstance(), CutDirection_ALONG_WIDTH_getInstance()]);
  } else {
    tmp_1 = listOf(settings.td_1);
  }
  var variants = tmp_1;
  if (fitting.n()) {
    optimizeGroup$consider(best, judge, new Solution(emptyList(), emptyList()));
  } else {
    var _iterator__ex2g4s_4 = variants.e();
    search: while (_iterator__ex2g4s_4.f()) {
      var variant = _iterator__ex2g4s_4.g();
      var search = new Search(usableStocks, settings.rf(VOID, VOID, VOID, VOID, VOID, VOID, variant));
      var _iterator__ex2g4s_5 = plan_0.yf_1.e();
      while (_iterator__ex2g4s_5.f()) {
        var order = _iterator__ex2g4s_5.g();
        var sorted = sortParts(fitting, order);
        var _iterator__ex2g4s_6 = plan_0.zf_1.e();
        while (_iterator__ex2g4s_6.f()) {
          var choice = _iterator__ex2g4s_6.g();
          var _iterator__ex2g4s_7 = plan_0.ag_1.e();
          while (_iterator__ex2g4s_7.f()) {
            var split = _iterator__ex2g4s_7.g();
            optimizeGroup$consider(best, judge, search.hg(sorted, choice, split));
            if (shouldStop())
              break search;
          }
        }
      }
      if (plan_0.bg_1) {
        var tmp0_safe_receiver = search.ig(fitting, plan_0, shouldStop);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          optimizeGroup$consider(best, judge, tmp0_safe_receiver);
        }
      }
      var random_0 = Random_0(settings.sd_1);
      var inductionVariable_0 = 0;
      var last = plan_0.cg_1;
      if (inductionVariable_0 < last)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (shouldStop())
            break search;
          var perturbed = perturb($this, sortParts(fitting, random(plan_0.yf_1, random_0)), random_0);
          optimizeGroup$consider(best, judge, search.hg(perturbed, random(plan_0.zf_1, random_0), random(plan_0.ag_1, random_0)));
        }
         while (inductionVariable_0 < last);
    }
  }
  var solution = ensureNotNull(best._v);
  var unplaced = plus(group($this, tooLarge, UnplacedReason_TOO_LARGE_getInstance()), group($this, solution.kg_1, UnplacedReason_NO_STOCK_LEFT_getInstance()));
  return new PanelResult(solution.jg_1, unplaced, EdgeBanding_instance.wf(parts));
}
function group($this, parts, reason) {
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s = parts.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var key = element.y7_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.g2(key, answer);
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
  var _iterator__ex2g4s_0 = destination.c1().e();
  while (_iterator__ex2g4s_0.f()) {
    var item = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.component1' call
    var id = item.w();
    // Inline function 'kotlin.collections.component2' call
    var list_0 = item.x();
    var tmp_0 = first(list_0).c8_1;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s_1 = list_0.e();
    while (_iterator__ex2g4s_1.f()) {
      var element_0 = _iterator__ex2g4s_1.g();
      var tmp_1 = sum;
      sum = tmp_1 + element_0.h8_1 | 0;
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
      var tmp = out.m(i);
      out.p1(i, out.m(j));
      out.p1(j, tmp);
    }
     while (inductionVariable < times);
  return out;
}
function sam$kotlin_Comparator$0_7(function_0) {
  this.og_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_7).t5 = function (a, b) {
  return this.og_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).n1 = function () {
  return this.og_1;
};
protoOf(sam$kotlin_Comparator$0_7).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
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
        tmp = tmp0.n();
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
        if (element.me(b)) {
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
  if (current == null || judge.pg(candidate, current) < 0) {
    best._v = candidate;
  }
}
function PanelOptimizer() {
}
protoOf(PanelOptimizer).qg = function (stocks, parts, settings, shouldStop) {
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
    var _iterator__ex2g4s = parts.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      if (!(element.f8_1 == null)) {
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
    this_0.g2(element_0.d9_1, element_0.g9_1);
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
    var key = element_1.f8_1;
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp_0;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.g2(key, answer);
      tmp_0 = answer;
    } else {
      tmp_0 = value;
    }
    var list = tmp_0;
    list.l(element_1);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  var this_1 = destination.c1();
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = PanelOptimizer$optimize$lambda_0;
  var tmp$ret$12 = new sam$kotlin_Comparator$0_7(tmp_1);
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
      if (material == null || element_2.k9_1 === material) {
        destination_0.l(element_2);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_4 = destination_0.e();
    while (_iterator__ex2g4s_4.f()) {
      var item = _iterator__ex2g4s_4.g();
      var tmp$ret$20 = item.nf(VOID, VOID, VOID, left.a1(item.d9_1));
      destination_1.l(tmp$ret$20);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_1.e();
    while (_iterator__ex2g4s_5.f()) {
      var element_3 = _iterator__ex2g4s_5.g();
      if (element_3.g9_1 == null || element_3.g9_1 > 0) {
        destination_2.l(element_3);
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
        var _iterator__ex2g4s_6 = stocks.e();
        while (_iterator__ex2g4s_6.f()) {
          var element_4 = _iterator__ex2g4s_6.g();
          if (material == null || element_4.k9_1 === material) {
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
        var size = element_5.b8_1;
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
    var _iterator__ex2g4s_8 = result.l8_1.e();
    while (_iterator__ex2g4s_8.f()) {
      var sheet = _iterator__ex2g4s_8.g();
      var tmp0_safe_receiver = left.a1(sheet.y8_1.d9_1);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp2 = sheet.y8_1.d9_1;
        // Inline function 'kotlin.collections.set' call
        var value_0 = tmp0_safe_receiver - 1 | 0;
        left.g2(tmp2, value_0);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_0 = result.l8_1;
    addAll(sheets, elements_0);
    // Inline function 'kotlin.collections.plusAssign' call
    var elements_1 = result.m8_1;
    addAll(unplaced, elements_1);
  }
  return new PanelResult(sheets, unplaced, EdgeBanding_instance.wf(parts));
};
protoOf(PanelOptimizer).x7 = function (stocks, parts, settings, shouldStop, $super) {
  settings = settings === VOID ? new PanelSettings() : settings;
  var tmp;
  if (shouldStop === VOID) {
    tmp = PanelOptimizer$optimize$lambda;
  } else {
    tmp = shouldStop;
  }
  shouldStop = tmp;
  return $super === VOID ? this.qg(stocks, parts, settings, shouldStop) : $super.qg.call(this, stocks, parts, settings, shouldStop);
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
  switch (order.e1_1) {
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
  var this_0 = new sam$kotlin_Comparator$0_9(tmp_0);
  var tmp_1 = sortParts$lambda_5(this_0);
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_1 = new sam$kotlin_Comparator$0_9(tmp_1);
  var tmp_2 = sortParts$lambda_6(this_1);
  // Inline function 'kotlin.comparisons.thenBy' call
  var this_2 = new sam$kotlin_Comparator$0_9(tmp_2);
  var tmp_3 = sortParts$lambda_7(this_2);
  var tmp$ret$3 = new sam$kotlin_Comparator$0_9(tmp_3);
  return sortedWith(parts, tmp$ret$3);
}
function SearchPlan(orders, choices, splits, perSheet, randomRestarts) {
  this.yf_1 = orders;
  this.zf_1 = choices;
  this.ag_1 = splits;
  this.bg_1 = perSheet;
  this.cg_1 = randomRestarts;
}
function plan(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.e1_1) {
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
  this.jg_1 = sheets;
  this.kg_1 = outOfStock;
  var tmp = this;
  var tmp0 = this.jg_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = tmp0.e();
    if (!iterator.f()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var tmp0_0 = iterator.g().b9_1;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxOfOrNull' call
      var iterator_0 = tmp0_0.e();
      if (!iterator_0.f()) {
        tmp$ret$2 = null;
        break $l$block_0;
      }
      var maxValue = iterator_0.g().x8();
      while (iterator_0.f()) {
        var v = iterator_0.g().x8();
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = maxValue;
        maxValue = Math.max(a, v);
      }
      tmp$ret$2 = maxValue;
    }
    var tmp0_elvis_lhs = tmp$ret$2;
    var maxValue_0 = tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
    while (iterator.f()) {
      var tmp0_1 = iterator.g().b9_1;
      var tmp$ret$7;
      $l$block_1: {
        // Inline function 'kotlin.collections.maxOfOrNull' call
        var iterator_1 = tmp0_1.e();
        if (!iterator_1.f()) {
          tmp$ret$7 = null;
          break $l$block_1;
        }
        var maxValue_1 = iterator_1.g().x8();
        while (iterator_1.f()) {
          var v_0 = iterator_1.g().x8();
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
  tmp.lg_1 = tmp0_elvis_lhs_1 == null ? 0.0 : tmp0_elvis_lhs_1;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.jg_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp_1 = sum;
    sum = tmp_1 + element.sf();
  }
  tmp_0.mg_1 = sum;
  var tmp_2 = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var _iterator__ex2g4s_0 = this.jg_1.e();
  while (_iterator__ex2g4s_0.f()) {
    var element_0 = _iterator__ex2g4s_0.g();
    var tmp_3 = sum_0;
    sum_0 = tmp_3 + element_0.a9_1.h() | 0;
  }
  tmp_2.ng_1 = sum_0;
}
function material($this, solution) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = solution.jg_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + ($this.gg_1 ? element.y8_1.h9_1 : element.y8_1.j9_1 ? 0.0 : element.x8());
  }
  return sum;
}
function better($this, a, b) {
  if (!(a.wc_1.j9_1 === b.wc_1.j9_1))
    return a.wc_1.j9_1;
  var ea = a.hd_1 / (a.wc_1.e9_1 * a.wc_1.f9_1);
  var eb = b.hd_1 / (b.wc_1.e9_1 * b.wc_1.f9_1);
  if (ea > eb + 1.0E-6)
    return true;
  if (ea < eb - 1.0E-6)
    return false;
  return a.hd_1 > b.hd_1 + 1.0E-6;
}
function initialCounts($this) {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = $this.dg_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    this_0.g2(element.d9_1, element.g9_1);
  }
  return this_0;
}
function available($this, counts, stock) {
  var left = counts.a1(stock.d9_1);
  return left == null || left > 0;
}
function consume($this, counts, stock) {
  var tmp0_elvis_lhs = counts.a1(stock.d9_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var left = tmp;
  var tmp2 = stock.d9_1;
  // Inline function 'kotlin.collections.set' call
  var value = left - 1 | 0;
  counts.g2(tmp2, value);
}
function sam$kotlin_Comparator$0_8(function_0) {
  this.rg_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_8).t5 = function (a, b) {
  return this.rg_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).n1 = function () {
  return this.rg_1;
};
protoOf(sam$kotlin_Comparator$0_8).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function Search$stockOrder$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.j9_1;
  var tmp$ret$2 = a.j9_1;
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
      var tmp_0 = b.e9_1 * b.f9_1;
      var tmp$ret$2 = a.e9_1 * a.f9_1;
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
      var tmp_0 = a.d9_1;
      var tmp$ret$2 = b.d9_1;
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Search(stocks, settings) {
  this.dg_1 = stocks;
  this.eg_1 = settings;
  var tmp = this;
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_0 = Search$stockOrder$lambda;
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_8(tmp_0);
  var tmp_1 = Search$stockOrder$lambda_0(this_0);
  // Inline function 'kotlin.comparisons.thenBy' call
  var this_1 = new sam$kotlin_Comparator$0_8(tmp_1);
  var tmp_2 = Search$stockOrder$lambda_1(this_1);
  var tmp$ret$2 = new sam$kotlin_Comparator$0_8(tmp_2);
  tmp.fg_1 = sortedWith(this.dg_1, tmp$ret$2);
  var tmp_3 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.dg_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.j9_1) {
      destination.l(element);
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
      var _iterator__ex2g4s_0 = destination.e();
      while (_iterator__ex2g4s_0.f()) {
        var element_0 = _iterator__ex2g4s_0.g();
        if (!(element_0.h9_1 > 0)) {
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
  tmp_3.gg_1 = tmp_4;
}
protoOf(Search).pg = function (a, b) {
  if (!(a.kg_1.h() === b.kg_1.h()))
    return compareTo(a.kg_1.h(), b.kg_1.h());
  var ma = material(this, a);
  var mb = material(this, b);
  if (ma < mb - 1.0E-6)
    return -1;
  if (ma > mb + 1.0E-6)
    return 1;
  if (this.eg_1.ud_1.equals(Priority_FEWEST_CUTS_getInstance()) && !(a.ng_1 === b.ng_1))
    return compareTo(a.ng_1, b.ng_1);
  if (a.lg_1 > b.lg_1 + 1.0E-6)
    return -1;
  if (a.lg_1 < b.lg_1 - 1.0E-6)
    return 1;
  return compareTo(a.mg_1, b.mg_1);
};
protoOf(Search).hg = function (ordered, choice, split) {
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
    var _iterator__ex2g4s = this.fg_1.e();
    $l$loop_1: while (_iterator__ex2g4s.f()) {
      var stock = _iterator__ex2g4s.g();
      if (!available(this, counts, stock))
        continue $l$loop_1;
      var sheet = new GuillotineSheet(stock, this.eg_1);
      var mask = booleanArray(remaining.h());
      var inductionVariable = 0;
      var last = remaining.h() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (sheet.ne(remaining.m(i), choice, split)) {
            mask[i] = true;
          }
        }
         while (inductionVariable <= last);
      if (sheet.ke() === 0)
        continue $l$loop_1;
      if (bestSheet == null || better(this, sheet, bestSheet)) {
        bestSheet = sheet;
        bestMask = mask;
      }
    }
    if (bestSheet == null)
      break $l$loop_2;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = bestSheet.pe();
    sheets.l(element);
    consume(this, counts, bestSheet.wc_1);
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
protoOf(Search).ig = function (parts, plan, shouldStop) {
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
    var _iterator__ex2g4s = this.fg_1.e();
    $l$loop_0: while (_iterator__ex2g4s.f()) {
      var stock = _iterator__ex2g4s.g();
      if (!available(this, counts, stock))
        continue $l$loop_0;
      var _iterator__ex2g4s_0 = plan.yf_1.e();
      while (_iterator__ex2g4s_0.f()) {
        var order = _iterator__ex2g4s_0.g();
        var sorted = sortParts(remaining, order);
        var _iterator__ex2g4s_1 = plan.zf_1.e();
        while (_iterator__ex2g4s_1.f()) {
          var choice = _iterator__ex2g4s_1.g();
          var _iterator__ex2g4s_2 = plan.ag_1.e();
          $l$loop_1: while (_iterator__ex2g4s_2.f()) {
            var split = _iterator__ex2g4s_2.g();
            var sheet = new GuillotineSheet(stock, this.eg_1);
            var mask = booleanArray(sorted.h());
            var inductionVariable = 0;
            var last = sorted.h() - 1 | 0;
            if (inductionVariable <= last)
              do {
                var i = inductionVariable;
                inductionVariable = inductionVariable + 1 | 0;
                if (sheet.ne(sorted.m(i), choice, split)) {
                  mask[i] = true;
                }
              }
               while (inductionVariable <= last);
            if (sheet.ke() === 0)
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
    var element = bestSheet.pe();
    sheets.l(element);
    consume(this, counts, bestSheet.wc_1);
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
function sam$kotlin_Comparator$0_9(function_0) {
  this.sg_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_9).t5 = function (a, b) {
  return this.sg_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_9).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_9).n1 = function () {
  return this.sg_1;
};
protoOf(sam$kotlin_Comparator$0_9).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sortParts$lambda(p) {
  return p.z7_1 * p.a8_1;
}
function sortParts$lambda_0(p) {
  var tmp0 = p.z7_1;
  // Inline function 'kotlin.math.max' call
  var b = p.a8_1;
  return Math.max(tmp0, b);
}
function sortParts$lambda_1(p) {
  var tmp0 = p.z7_1;
  // Inline function 'kotlin.math.min' call
  var b = p.a8_1;
  return Math.min(tmp0, b);
}
function sortParts$lambda_2(p) {
  return p.z7_1 + p.a8_1;
}
function sortParts$lambda_3(p) {
  return p.z7_1;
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
      var tmp_0 = b.z7_1 * b.a8_1;
      var tmp$ret$2 = a.z7_1 * a.a8_1;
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
      var tmp0 = b.z7_1;
      // Inline function 'kotlin.math.max' call
      var b_0 = b.a8_1;
      var tmp_0 = Math.max(tmp0, b_0);
      var tmp0_0 = a.z7_1;
      // Inline function 'kotlin.math.max' call
      var b_1 = a.a8_1;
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
      var tmp_0 = a.y7_1;
      var tmp$ret$2 = b.y7_1;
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
  this.tg_1 = x;
  this.ug_1 = y;
}
protoOf(Point).toString = function () {
  return 'Point(x=' + this.tg_1 + ', y=' + this.ug_1 + ')';
};
protoOf(Point).hashCode = function () {
  var result = getNumberHashCode(this.tg_1);
  result = imul_0(result, 31) + getNumberHashCode(this.ug_1) | 0;
  return result;
};
protoOf(Point).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Point))
    return false;
  if (!equals(this.tg_1, other.tg_1))
    return false;
  if (!equals(this.ug_1, other.ug_1))
    return false;
  return true;
};
function Blank(length, width, outlines) {
  this.vg_1 = length;
  this.wg_1 = width;
  this.xg_1 = outlines;
}
protoOf(Blank).toString = function () {
  return 'Blank(length=' + this.vg_1 + ', width=' + this.wg_1 + ', outlines=' + toString_1(this.xg_1) + ')';
};
protoOf(Blank).hashCode = function () {
  var result = getNumberHashCode(this.vg_1);
  result = imul_0(result, 31) + getNumberHashCode(this.wg_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.xg_1) | 0;
  return result;
};
protoOf(Blank).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Blank))
    return false;
  if (!equals(this.vg_1, other.vg_1))
    return false;
  if (!equals(this.wg_1, other.wg_1))
    return false;
  if (!equals(this.xg_1, other.xg_1))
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
      var tmp$ret$2 = new Point(item.tg_1, item.ug_1 - $minY);
      destination.l(tmp$ret$2);
    }
    return destination;
  };
}
function blanks$of($part, $kerf, pieces, quantity) {
  var blank = Shapes_instance.yg($part.g8_1, $part.z7_1, $part.a8_1, pieces, $kerf);
  return $part.pf(VOID, blank.vg_1, blank.wg_1, quantity, VOID, VOID, VOID, VOID, VOID, pieces, blank.xg_1, $part.z7_1, $part.a8_1);
}
function Shapes() {
}
protoOf(Shapes).zg = function (shape, base) {
  return shape.equals(PartShape_ISOSCELES_TRIANGLE_getInstance()) ? base / 2 : 0.0;
};
protoOf(Shapes).ah = function (shape, base, height) {
  var p = this.zg(shape, base);
  // Inline function 'kotlin.math.hypot' call
  var tmp = hypot(p, height);
  // Inline function 'kotlin.math.hypot' call
  var x = base - p;
  var tmp$ret$1 = hypot(x, height);
  return listOf_0([base, tmp, tmp$ret$1]);
};
protoOf(Shapes).uf = function (shape, length, width, edges) {
  var tmp;
  switch (shape.e1_1) {
    case 0:
      tmp = edges.jf() * length + edges.kf() * width;
      break;
    case 3:
      tmp = edges.ff_1 ? 3.141592653589793 * length : 0.0;
      break;
    case 1:
    case 2:
      var _destruct__k2r9zo = this.ah(shape, length, width);
      // Inline function 'kotlin.collections.component1' call

      var base = _destruct__k2r9zo.m(0);
      // Inline function 'kotlin.collections.component2' call

      var left = _destruct__k2r9zo.m(1);
      // Inline function 'kotlin.collections.component3' call

      var right = _destruct__k2r9zo.m(2);
      tmp = (edges.ff_1 ? base : 0.0) + (edges.hf_1 ? left : 0.0) + (edges.if_1 ? right : 0.0);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
protoOf(Shapes).vf = function (shape, edges) {
  var tmp;
  switch (shape.e1_1) {
    case 0:
      tmp = edges.lf();
      break;
    case 3:
      tmp = edges.ff_1 ? 1 : 0;
      break;
    case 1:
    case 2:
      tmp = ((edges.ff_1 ? 1 : 0) + (edges.hf_1 ? 1 : 0) | 0) + (edges.if_1 ? 1 : 0) | 0;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
protoOf(Shapes).yg = function (shape, length, width, pieces, kerf) {
  if (!get_isTriangle(shape))
    return new Blank(length, width, emptyList());
  var b = length;
  var h = width;
  var p = this.zg(shape, b);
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
    var tmp$ret$3 = new Point(item.tg_1 + nx, item.ug_1 + ny);
    destination.l(tmp$ret$3);
  }
  var down = destination;
  var all = plus(up, down);
  // Inline function 'kotlin.collections.minOf' call
  var iterator = all.e();
  if (!iterator.f())
    throw NoSuchElementException_init_$Create$();
  var minValue = iterator.g().ug_1;
  while (iterator.f()) {
    var v = iterator.g().ug_1;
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
  var maxValue = iterator_0.g().tg_1;
  while (iterator_0.f()) {
    var v_0 = iterator_0.g().tg_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_0 = maxValue;
    maxValue = Math.max(a_0, v_0);
  }
  var tmp = maxValue;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_1 = all.e();
  if (!iterator_1.f())
    throw NoSuchElementException_init_$Create$();
  var maxValue_0 = iterator_1.g().ug_1;
  while (iterator_1.f()) {
    var v_1 = iterator_1.g().ug_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_1 = maxValue_0;
    maxValue_0 = Math.max(a_1, v_1);
  }
  var tmp$ret$12 = maxValue_0;
  return new Blank(tmp, tmp$ret$12 - minY, listOf_0([shift(up), shift(down)]));
};
protoOf(Shapes).xf = function (part, kerf, fits) {
  if (!get_isTriangle(part.g8_1))
    return listOf(part);
  var single = blanks$of(part, kerf, 1, part.b8_1);
  if (part.b8_1 < 2)
    return listOf(single);
  var pair = blanks$of(part, kerf, 2, part.b8_1 / 2 | 0);
  if (!fits(pair))
    return listOf(single);
  return (part.b8_1 % 2 | 0) === 0 ? listOf(pair) : listOf_0([pair, single.pf(VOID, VOID, VOID, 1)]);
};
protoOf(Shapes).oe = function (outlines, x, y, blankWidth, rotated) {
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
      var tmp$ret$5 = rotated ? new Point(x + blankWidth - item_0.ug_1, y + item_0.tg_1) : new Point(x + item_0.tg_1, y + item_0.ug_1);
      destination_0.l(tmp$ret$5);
    }
    destination.l(destination_0);
  }
  return destination;
};
protoOf(Shapes).bh = function (points) {
  var sum = 0.0;
  var inductionVariable = 0;
  var last = points.h() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var a = points.m(i);
      var b = points.m((i + 1 | 0) % points.h() | 0);
      sum = sum + (a.tg_1 * b.ug_1 - b.tg_1 * a.ug_1);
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
  switch (_this__u8e3s4.s9_1.e1_1) {
    case 0:
      tmp = _this__u8e3s4.p9_1 * _this__u8e3s4.q9_1;
      break;
    case 3:
      var tmp0 = _this__u8e3s4.p9_1;
      // Inline function 'kotlin.math.min' call

      var b = _this__u8e3s4.q9_1;
      var tmp_0 = 3.141592653589793 * Math.min(tmp0, b);
      var tmp0_0 = _this__u8e3s4.p9_1;
      // Inline function 'kotlin.math.min' call

      var b_0 = _this__u8e3s4.q9_1;
      tmp = tmp_0 * Math.min(tmp0_0, b_0) / 4;
      break;
    case 1:
    case 2:
      // Inline function 'kotlin.collections.sumOf' call

      var sum = 0;
      var _iterator__ex2g4s = _this__u8e3s4.u9_1.e();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.g();
        var tmp_1 = sum;
        sum = tmp_1 + Shapes_instance.bh(element);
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
  this.ch_1 = breakagePercent;
  this.dh_1 = perBox;
  this.eh_1 = m2PerBox;
  this.fh_1 = adhesiveKgPerM2;
  this.gh_1 = thickness;
  this.hh_1 = groutDensity;
  this.ih_1 = pricePerTile;
  this.jh_1 = pricePerM2;
  this.kh_1 = reuseOffcuts;
}
protoOf(Materials).toString = function () {
  return 'Materials(breakagePercent=' + this.ch_1 + ', perBox=' + this.dh_1 + ', m2PerBox=' + this.eh_1 + ', adhesiveKgPerM2=' + this.fh_1 + ', thickness=' + this.gh_1 + ', groutDensity=' + this.hh_1 + ', pricePerTile=' + this.ih_1 + ', pricePerM2=' + this.jh_1 + ', reuseOffcuts=' + this.kh_1 + ')';
};
protoOf(Materials).hashCode = function () {
  var result = getNumberHashCode(this.ch_1);
  result = imul_0(result, 31) + (this.dh_1 == null ? 0 : this.dh_1) | 0;
  result = imul_0(result, 31) + (this.eh_1 == null ? 0 : getNumberHashCode(this.eh_1)) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fh_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.gh_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.hh_1) | 0;
  result = imul_0(result, 31) + (this.ih_1 == null ? 0 : getNumberHashCode(this.ih_1)) | 0;
  result = imul_0(result, 31) + (this.jh_1 == null ? 0 : getNumberHashCode(this.jh_1)) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.kh_1) | 0;
  return result;
};
protoOf(Materials).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Materials))
    return false;
  if (!equals(this.ch_1, other.ch_1))
    return false;
  if (!(this.dh_1 == other.dh_1))
    return false;
  if (!equals(this.eh_1, other.eh_1))
    return false;
  if (!equals(this.fh_1, other.fh_1))
    return false;
  if (!equals(this.gh_1, other.gh_1))
    return false;
  if (!equals(this.hh_1, other.hh_1))
    return false;
  if (!equals(this.ih_1, other.ih_1))
    return false;
  if (!equals(this.jh_1, other.jh_1))
    return false;
  if (!(this.kh_1 === other.kh_1))
    return false;
  return true;
};
function CutGroup(length, width, count, notched) {
  this.kc_1 = length;
  this.lc_1 = width;
  this.mc_1 = count;
  this.nc_1 = notched;
}
protoOf(CutGroup).toString = function () {
  return 'CutGroup(length=' + this.kc_1 + ', width=' + this.lc_1 + ', count=' + this.mc_1 + ', notched=' + this.nc_1 + ')';
};
protoOf(CutGroup).hashCode = function () {
  var result = this.kc_1;
  result = imul_0(result, 31) + this.lc_1 | 0;
  result = imul_0(result, 31) + this.mc_1 | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.nc_1) | 0;
  return result;
};
protoOf(CutGroup).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CutGroup))
    return false;
  if (!(this.kc_1 === other.kc_1))
    return false;
  if (!(this.lc_1 === other.lc_1))
    return false;
  if (!(this.mc_1 === other.mc_1))
    return false;
  if (!(this.nc_1 === other.nc_1))
    return false;
  return true;
};
function Estimate(areaM2, fullTiles, cutTiles, tilesForCuts, tilesNeeded, tilesToBuy, boxes, adhesiveKg, groutKg, cost, cutList) {
  this.rb_1 = areaM2;
  this.sb_1 = fullTiles;
  this.tb_1 = cutTiles;
  this.ub_1 = tilesForCuts;
  this.vb_1 = tilesNeeded;
  this.wb_1 = tilesToBuy;
  this.xb_1 = boxes;
  this.yb_1 = adhesiveKg;
  this.zb_1 = groutKg;
  this.ac_1 = cost;
  this.bc_1 = cutList;
}
protoOf(Estimate).toString = function () {
  return 'Estimate(areaM2=' + this.rb_1 + ', fullTiles=' + this.sb_1 + ', cutTiles=' + this.tb_1 + ', tilesForCuts=' + this.ub_1 + ', tilesNeeded=' + this.vb_1 + ', tilesToBuy=' + this.wb_1 + ', boxes=' + this.xb_1 + ', adhesiveKg=' + this.yb_1 + ', groutKg=' + this.zb_1 + ', cost=' + this.ac_1 + ', cutList=' + toString_1(this.bc_1) + ')';
};
protoOf(Estimate).hashCode = function () {
  var result = getNumberHashCode(this.rb_1);
  result = imul_0(result, 31) + this.sb_1 | 0;
  result = imul_0(result, 31) + this.tb_1 | 0;
  result = imul_0(result, 31) + this.ub_1 | 0;
  result = imul_0(result, 31) + this.vb_1 | 0;
  result = imul_0(result, 31) + this.wb_1 | 0;
  result = imul_0(result, 31) + (this.xb_1 == null ? 0 : this.xb_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.yb_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.zb_1) | 0;
  result = imul_0(result, 31) + (this.ac_1 == null ? 0 : getNumberHashCode(this.ac_1)) | 0;
  result = imul_0(result, 31) + hashCode_0(this.bc_1) | 0;
  return result;
};
protoOf(Estimate).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Estimate))
    return false;
  if (!equals(this.rb_1, other.rb_1))
    return false;
  if (!(this.sb_1 === other.sb_1))
    return false;
  if (!(this.tb_1 === other.tb_1))
    return false;
  if (!(this.ub_1 === other.ub_1))
    return false;
  if (!(this.vb_1 === other.vb_1))
    return false;
  if (!(this.wb_1 === other.wb_1))
    return false;
  if (!(this.xb_1 == other.xb_1))
    return false;
  if (!equals(this.yb_1, other.yb_1))
    return false;
  if (!equals(this.zb_1, other.zb_1))
    return false;
  if (!equals(this.ac_1, other.ac_1))
    return false;
  if (!equals(this.bc_1, other.bc_1))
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
    var key = new Triple(roundToInt(element.lh().uc_1), roundToInt(element.lh().vc_1), !element.mh());
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination.a1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination.g2(key, answer);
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
  var _iterator__ex2g4s_0 = destination.c1().e();
  while (_iterator__ex2g4s_0.f()) {
    var item = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.component1' call
    var k = item.w();
    // Inline function 'kotlin.collections.component2' call
    var v = item.x();
    var tmp$ret$8 = new CutGroup(k.t7_1, k.u7_1, v.h(), k.v7_1);
    destination_0.l(tmp$ret$8);
  }
  var tmp_0 = destination_0;
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = Estimator$cutList$lambda;
  // Inline function 'kotlin.comparisons.thenByDescending' call
  var this_0 = new sam$kotlin_Comparator$0_11(tmp_1);
  var tmp_2 = Estimator$cutList$lambda_0(this_0);
  var tmp$ret$12 = new sam$kotlin_Comparator$0_11(tmp_2);
  return sortedWith(tmp_0, tmp$ret$12);
}
function sam$kotlin_Comparator$0_10(function_0) {
  this.nh_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_10).t5 = function (a, b) {
  return this.nh_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_10).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_10).n1 = function () {
  return this.nh_1;
};
protoOf(sam$kotlin_Comparator$0_10).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sam$kotlin_Comparator$0_11(function_0) {
  this.oh_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_11).t5 = function (a, b) {
  return this.oh_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_11).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_11).n1 = function () {
  return this.oh_1;
};
protoOf(sam$kotlin_Comparator$0_11).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function Estimator$tilesForCuts$Need(w, h, simple) {
  this.ph_1 = w;
  this.qh_1 = h;
  this.rh_1 = simple;
}
protoOf(Estimator$tilesForCuts$Need).toString = function () {
  return 'Need(w=' + this.ph_1 + ', h=' + this.qh_1 + ', simple=' + this.rh_1 + ')';
};
protoOf(Estimator$tilesForCuts$Need).hashCode = function () {
  var result = getNumberHashCode(this.ph_1);
  result = imul_0(result, 31) + getNumberHashCode(this.qh_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.rh_1) | 0;
  return result;
};
protoOf(Estimator$tilesForCuts$Need).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Estimator$tilesForCuts$Need))
    return false;
  if (!equals(this.ph_1, other.ph_1))
    return false;
  if (!equals(this.qh_1, other.qh_1))
    return false;
  if (!(this.rh_1 === other.rh_1))
    return false;
  return true;
};
function Estimator$tilesForCuts$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.ph_1 * b.qh_1;
  var tmp$ret$2 = a.ph_1 * a.qh_1;
  return compareValues(tmp, tmp$ret$2);
}
function tilesForCuts$fits($tile, r, n) {
  return r.p7_1 >= n.ph_1 - 1.0E-6 && r.q7_1 >= n.qh_1 - 1.0E-6 || ($tile.vh() && r.p7_1 >= n.qh_1 - 1.0E-6 && r.q7_1 >= n.ph_1 - 1.0E-6);
}
function tilesForCuts$leftover($kerf, srcW, srcH, n) {
  var a = (srcW - n.ph_1 - $kerf) * srcH;
  var b = srcW * (srcH - n.qh_1 - $kerf);
  return a <= 0 && b <= 0 ? null : a >= b ? to(srcW - n.ph_1 - $kerf, srcH) : to(srcW, srcH - n.qh_1 - $kerf);
}
function Estimator$cutList$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.mc_1;
  var tmp$ret$2 = a.mc_1;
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
      var tmp_0 = imul_0(b.kc_1, b.lc_1);
      var tmp$ret$2 = imul_0(a.kc_1, a.lc_1);
      tmp = compareValues(tmp_0, tmp$ret$2);
    }
    return tmp;
  };
}
function Estimator() {
}
protoOf(Estimator).qb = function (layout, materials) {
  var tile = layout.dc_1;
  var full = layout.wh().h();
  var cuts = layout.xh();
  var forCuts = materials.kh_1 ? this.bi(cuts, tile, layout.ec_1.ai_1) : cuts.h();
  var needed = full + forCuts | 0;
  // Inline function 'kotlin.math.ceil' call
  var x = needed * (1 + materials.ch_1 / 100) - 1.0E-9;
  var tmp$ret$0 = Math.ceil(x);
  var toBuy = numberToInt(tmp$ret$0);
  var tileM2 = tile.sh_1 * tile.th_1 / 1000000.0;
  var tmp;
  if (!(materials.dh_1 == null) && materials.dh_1 > 0) {
    // Inline function 'kotlin.math.ceil' call
    var x_0 = toBuy / materials.dh_1;
    var tmp$ret$1 = Math.ceil(x_0);
    tmp = numberToInt(tmp$ret$1);
  } else if (!(materials.eh_1 == null) && materials.eh_1 > 0) {
    // Inline function 'kotlin.math.ceil' call
    var x_1 = toBuy * tileM2 / materials.eh_1 - 1.0E-9;
    var tmp$ret$2 = Math.ceil(x_1);
    tmp = numberToInt(tmp$ret$2);
  } else {
    tmp = null;
  }
  var boxes = tmp;
  var area = layout.cc_1.ci() / 1000000.0;
  var cost = !(materials.ih_1 == null) ? materials.ih_1 * toBuy : !(materials.jh_1 == null) ? materials.jh_1 * toBuy * tileM2 : null;
  return new Estimate(area, full, cuts.h(), forCuts, needed, toBuy, boxes, area * materials.fh_1, area * this.di(tile, materials.gh_1, materials.hh_1), cost, cutList(this, cuts));
};
protoOf(Estimator).di = function (tile, thickness, density) {
  return (tile.sh_1 + tile.th_1) / (tile.sh_1 * tile.th_1) * thickness * tile.uh_1 * density;
};
protoOf(Estimator).bi = function (cuts, tile, kerf) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(cuts, 10));
  var _iterator__ex2g4s = cuts.e();
  while (_iterator__ex2g4s.f()) {
    var item = _iterator__ex2g4s.g();
    var tmp$ret$2 = new Estimator$tilesForCuts$Need(item.lh().uc_1, item.lh().vc_1, item.mh());
    destination.l(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = Estimator$tilesForCuts$lambda;
  var tmp$ret$4 = new sam$kotlin_Comparator$0_10(tmp);
  var needs = sortedWith(destination, tmp$ret$4);
  // Inline function 'kotlin.collections.mutableListOf' call
  var pool = ArrayList_init_$Create$();
  var newTiles = 0;
  var _iterator__ex2g4s_0 = needs.e();
  while (_iterator__ex2g4s_0.f()) {
    var n = _iterator__ex2g4s_0.g();
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = withIndex(pool);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = tmp0.e();
    while (_iterator__ex2g4s_1.f()) {
      var element = _iterator__ex2g4s_1.g();
      if (tilesForCuts$fits(tile, element.b6_1, n)) {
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
      var minValue = it.b6_1.p7_1 * it.b6_1.q7_1;
      do {
        var e = iterator.g();
        var v = e.b6_1.p7_1 * e.b6_1.q7_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.f());
      tmp$ret$9 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$9;
    var i = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.a6_1;
    if (!(i == null)) {
      var src = pool.w1(i);
      var _destruct__k2r9zo = src.p7_1 >= n.ph_1 - 1.0E-6 && src.q7_1 >= n.qh_1 - 1.0E-6 ? src : to(src.q7_1, src.p7_1);
      var sw = _destruct__k2r9zo.r7();
      var sh = _destruct__k2r9zo.s7();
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
      if (n.rh_1) {
        var tmp2_safe_receiver = tilesForCuts$leftover(kerf, tile.sh_1, tile.th_1, n);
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
function Companion_12() {
  this.ei_1 = 1.0E-6;
}
var Companion_instance_12;
function Companion_getInstance_12() {
  return Companion_instance_12;
}
function Rect(x, y, w, h) {
  this.sc_1 = x;
  this.tc_1 = y;
  this.uc_1 = w;
  this.vc_1 = h;
}
protoOf(Rect).fi = function () {
  return this.sc_1 + this.uc_1;
};
protoOf(Rect).gi = function () {
  return this.tc_1 + this.vc_1;
};
protoOf(Rect).x8 = function () {
  return this.uc_1 * this.vc_1;
};
protoOf(Rect).hi = function () {
  return this.uc_1 <= 1.0E-6 || this.vc_1 <= 1.0E-6;
};
protoOf(Rect).ii = function (o) {
  var tmp0 = this.sc_1;
  // Inline function 'kotlin.math.max' call
  var b = o.sc_1;
  var l = Math.max(tmp0, b);
  var tmp0_0 = this.tc_1;
  // Inline function 'kotlin.math.max' call
  var b_0 = o.tc_1;
  var t = Math.max(tmp0_0, b_0);
  var tmp0_1 = this.fi();
  // Inline function 'kotlin.math.min' call
  var b_1 = o.fi();
  var r = Math.min(tmp0_1, b_1);
  var tmp0_2 = this.gi();
  // Inline function 'kotlin.math.min' call
  var b_2 = o.gi();
  var b_3 = Math.min(tmp0_2, b_2);
  return r - l > 1.0E-6 && b_3 - t > 1.0E-6 ? new Rect(l, t, r - l, b_3 - t) : null;
};
protoOf(Rect).ji = function (o) {
  var tmp0_elvis_lhs = this.ii(o);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return listOf(this);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var i = tmp;
  // Inline function 'kotlin.collections.filterNot' call
  var tmp0 = listOf_0([new Rect(this.sc_1, this.tc_1, this.uc_1, i.tc_1 - this.tc_1), new Rect(this.sc_1, i.gi(), this.uc_1, this.gi() - i.gi()), new Rect(this.sc_1, i.tc_1, i.sc_1 - this.sc_1, i.vc_1), new Rect(i.fi(), i.tc_1, this.fi() - i.fi(), i.vc_1)]);
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.hi()) {
      destination.l(element);
    }
  }
  return destination;
};
protoOf(Rect).toString = function () {
  return 'Rect(x=' + this.sc_1 + ', y=' + this.tc_1 + ', w=' + this.uc_1 + ', h=' + this.vc_1 + ')';
};
protoOf(Rect).hashCode = function () {
  var result = getNumberHashCode(this.sc_1);
  result = imul_0(result, 31) + getNumberHashCode(this.tc_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.uc_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.vc_1) | 0;
  return result;
};
protoOf(Rect).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Rect))
    return false;
  if (!equals(this.sc_1, other.sc_1))
    return false;
  if (!equals(this.tc_1, other.tc_1))
    return false;
  if (!equals(this.uc_1, other.uc_1))
    return false;
  if (!equals(this.vc_1, other.vc_1))
    return false;
  return true;
};
function bounds(_this__u8e3s4) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = _this__u8e3s4.e();
  if (!iterator.f())
    throw NoSuchElementException_init_$Create$();
  var minValue = iterator.g().sc_1;
  while (iterator.f()) {
    var v = iterator.g().sc_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a = minValue;
    minValue = Math.min(a, v);
  }
  var l = minValue;
  // Inline function 'kotlin.collections.minOf' call
  var iterator_0 = _this__u8e3s4.e();
  if (!iterator_0.f())
    throw NoSuchElementException_init_$Create$();
  var minValue_0 = iterator_0.g().tc_1;
  while (iterator_0.f()) {
    var v_0 = iterator_0.g().tc_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = minValue_0;
    minValue_0 = Math.min(a_0, v_0);
  }
  var t = minValue_0;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_1 = _this__u8e3s4.e();
  if (!iterator_1.f())
    throw NoSuchElementException_init_$Create$();
  var maxValue = iterator_1.g().fi();
  while (iterator_1.f()) {
    var v_1 = iterator_1.g().fi();
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_1 = maxValue;
    maxValue = Math.max(a_1, v_1);
  }
  var tmp = maxValue - l;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_2 = _this__u8e3s4.e();
  if (!iterator_2.f())
    throw NoSuchElementException_init_$Create$();
  var maxValue_0 = iterator_2.g().gi();
  while (iterator_2.f()) {
    var v_2 = iterator_2.g().gi();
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
  this.sh_1 = length;
  this.th_1 = width;
  this.uh_1 = joint;
  // Inline function 'kotlin.require' call
  if (!(this.sh_1 > 0 && this.th_1 > 0)) {
    var message = 'Karo \xF6l\xE7\xFCs\xFC pozitif olmal\u0131';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.uh_1 >= 0)) {
    var message_0 = 'Derz negatif olamaz';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(Tile).ki = function () {
  return this.sh_1 + this.uh_1;
};
protoOf(Tile).li = function () {
  return this.th_1 + this.uh_1;
};
protoOf(Tile).vh = function () {
  return this.sh_1 === this.th_1;
};
protoOf(Tile).toString = function () {
  return 'Tile(length=' + this.sh_1 + ', width=' + this.th_1 + ', joint=' + this.uh_1 + ')';
};
protoOf(Tile).hashCode = function () {
  var result = getNumberHashCode(this.sh_1);
  result = imul_0(result, 31) + getNumberHashCode(this.th_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.uh_1) | 0;
  return result;
};
protoOf(Tile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tile))
    return false;
  if (!equals(this.sh_1, other.sh_1))
    return false;
  if (!equals(this.th_1, other.th_1))
    return false;
  if (!equals(this.uh_1, other.uh_1))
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
  this.oi_1 = shift;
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
function Companion_13() {
}
protoOf(Companion_13).pi = function (width, height, openings) {
  return new Surface(listOf(new Rect(0.0, 0.0, width, height)), openings);
};
protoOf(Companion_13).lb = function (width, height, openings, $super) {
  openings = openings === VOID ? emptyList() : openings;
  return $super === VOID ? this.pi(width, height, openings) : $super.pi.call(this, width, height, openings);
};
protoOf(Companion_13).qi = function (width, height, notchW, notchH, openings) {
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
    if (!element.hi()) {
      destination.l(element);
    }
  }
  return new Surface(destination, openings);
};
protoOf(Companion_13).mb = function (width, height, notchW, notchH, openings, $super) {
  openings = openings === VOID ? emptyList() : openings;
  return $super === VOID ? this.qi(width, height, notchW, notchH, openings) : $super.qi.call(this, width, height, notchW, notchH, openings);
};
var Companion_instance_13;
function Companion_getInstance_13() {
  return Companion_instance_13;
}
function Surface(areas, openings) {
  openings = openings === VOID ? emptyList() : openings;
  this.ic_1 = areas;
  this.jc_1 = openings;
  // Inline function 'kotlin.collections.isNotEmpty' call
  // Inline function 'kotlin.require' call
  if (!!this.ic_1.n()) {
    var message = 'Y\xFCzey bo\u015F';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(Surface).ri = function () {
  return bounds(this.ic_1);
};
protoOf(Surface).ci = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.ic_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    var tmp0 = this.jc_1;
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
        var list = element_1.ji(element_0);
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
      sum_0 = tmp_0 + element_2.x8();
    }
    sum = tmp + sum_0;
  }
  return sum;
};
protoOf(Surface).toString = function () {
  return 'Surface(areas=' + toString_1(this.ic_1) + ', openings=' + toString_1(this.jc_1) + ')';
};
protoOf(Surface).hashCode = function () {
  var result = hashCode_0(this.ic_1);
  result = imul_0(result, 31) + hashCode_0(this.jc_1) | 0;
  return result;
};
protoOf(Surface).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Surface))
    return false;
  if (!equals(this.ic_1, other.ic_1))
    return false;
  if (!equals(this.jc_1, other.jc_1))
    return false;
  return true;
};
function LayoutSettings(pattern, start, kerf) {
  pattern = pattern === VOID ? Pattern_STRAIGHT_getInstance() : pattern;
  start = start === VOID ? Start_AUTO_getInstance() : start;
  kerf = kerf === VOID ? 2.0 : kerf;
  this.yh_1 = pattern;
  this.zh_1 = start;
  this.ai_1 = kerf;
}
protoOf(LayoutSettings).toString = function () {
  return 'LayoutSettings(pattern=' + this.yh_1.toString() + ', start=' + this.zh_1.toString() + ', kerf=' + this.ai_1 + ')';
};
protoOf(LayoutSettings).hashCode = function () {
  var result = this.yh_1.hashCode();
  result = imul_0(result, 31) + this.zh_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ai_1) | 0;
  return result;
};
protoOf(LayoutSettings).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LayoutSettings))
    return false;
  if (!this.yh_1.equals(other.yh_1))
    return false;
  if (!this.zh_1.equals(other.zh_1))
    return false;
  if (!equals(this.ai_1, other.ai_1))
    return false;
  return true;
};
function LaidTile(tile, pieces) {
  this.oc_1 = tile;
  this.pc_1 = pieces;
}
protoOf(LaidTile).qc = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.pc_1.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    var tmp = sum;
    sum = tmp + element.x8();
  }
  return sum >= this.oc_1.x8() - 0.001;
};
protoOf(LaidTile).lh = function () {
  return bounds(this.pc_1);
};
protoOf(LaidTile).rc = function () {
  var tmp;
  if (!this.qc()) {
    var tmp0 = this.lh().uc_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.lh().vc_1;
    tmp = Math.min(tmp0, b) < 5.0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(LaidTile).mh = function () {
  return !this.qc() && this.pc_1.h() === 1;
};
protoOf(LaidTile).toString = function () {
  return 'LaidTile(tile=' + this.oc_1.toString() + ', pieces=' + toString_1(this.pc_1) + ')';
};
protoOf(LaidTile).hashCode = function () {
  var result = this.oc_1.hashCode();
  result = imul_0(result, 31) + hashCode_0(this.pc_1) | 0;
  return result;
};
protoOf(LaidTile).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LaidTile))
    return false;
  if (!this.oc_1.equals(other.oc_1))
    return false;
  if (!equals(this.pc_1, other.pc_1))
    return false;
  return true;
};
function Layout(surface, tile, settings, originX, originY, tiles) {
  this.cc_1 = surface;
  this.dc_1 = tile;
  this.ec_1 = settings;
  this.fc_1 = originX;
  this.gc_1 = originY;
  this.hc_1 = tiles;
}
protoOf(Layout).wh = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.hc_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (element.qc()) {
      destination.l(element);
    }
  }
  return destination;
};
protoOf(Layout).xh = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.hc_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.e();
  while (_iterator__ex2g4s.f()) {
    var element = _iterator__ex2g4s.g();
    if (!element.qc() && !element.rc()) {
      destination.l(element);
    }
  }
  return destination;
};
protoOf(Layout).si = function () {
  var tmp0 = this.xh();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.minOfOrNull' call
    var iterator = tmp0.e();
    if (!iterator.f()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var it = iterator.g();
    var tmp0_0 = it.lh().uc_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = it.lh().vc_1;
    var minValue = Math.min(tmp0_0, b);
    while (iterator.f()) {
      var it_0 = iterator.g();
      var tmp0_1 = it_0.lh().uc_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = it_0.lh().vc_1;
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
    var tmp0_2 = this.dc_1.sh_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_1 = this.dc_1.th_1;
    tmp = Math.min(tmp0_2, b_1);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(Layout).ti = function () {
  return Planner_instance.ui(this.dc_1);
};
protoOf(Layout).vi = function () {
  return this.si() < this.ti();
};
protoOf(Layout).toString = function () {
  return 'Layout(surface=' + this.cc_1.toString() + ', tile=' + this.dc_1.toString() + ', settings=' + this.ec_1.toString() + ', originX=' + this.fc_1 + ', originY=' + this.gc_1 + ', tiles=' + toString_1(this.hc_1) + ')';
};
protoOf(Layout).hashCode = function () {
  var result = this.cc_1.hashCode();
  result = imul_0(result, 31) + this.dc_1.hashCode() | 0;
  result = imul_0(result, 31) + this.ec_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fc_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.gc_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.hc_1) | 0;
  return result;
};
protoOf(Layout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Layout))
    return false;
  if (!this.cc_1.equals(other.cc_1))
    return false;
  if (!this.dc_1.equals(other.dc_1))
    return false;
  if (!this.ec_1.equals(other.ec_1))
    return false;
  if (!equals(this.fc_1, other.fc_1))
    return false;
  if (!equals(this.gc_1, other.gc_1))
    return false;
  if (!equals(this.hc_1, other.hc_1))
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
  var tmp0 = get_indices(a);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.h7_1;
    var last = tmp0.i7_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        // Inline function 'kotlin.math.abs' call
        var x = a.m(it) - b.m(it);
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
    tmp = compareTo(a.m(tmp0_safe_receiver), b.m(tmp0_safe_receiver));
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
  var inductionVariable = this_0.h7_1;
  var last = this_0.i7_1;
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
  var ranked = sortedWith(tmp, new sam$kotlin_Comparator$0_12(tmp_0));
  // Inline function 'kotlin.collections.mutableListOf' call
  var picked = ArrayList_init_$Create$();
  var seen = HashSet_init_$Create$();
  var _iterator__ex2g4s_0 = ranked.e();
  $l$loop: while (_iterator__ex2g4s_0.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s_0.g();
    var o = _destruct__k2r9zo.r7();
    var k = _destruct__k2r9zo.s7();
    var sig = to(numberToInt(-k.m(1)), roundToLong(k.m(2)));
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
  this.wi_1 = pos;
  this.xi_1 = after;
}
protoOf(Edge).toString = function () {
  return 'Edge(pos=' + this.wi_1 + ', after=' + this.xi_1 + ')';
};
protoOf(Edge).hashCode = function () {
  var result = getNumberHashCode(this.wi_1);
  result = imul_0(result, 31) + getBooleanHashCode(this.xi_1) | 0;
  return result;
};
protoOf(Edge).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Edge))
    return false;
  if (!equals(this.wi_1, other.wi_1))
    return false;
  if (!(this.xi_1 === other.xi_1))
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
      var b = $this.yi(e, origin, s, size, pitch);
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
      if ($this.yi(e, origin, s, size, pitch) < size - 1.0E-6) {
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
  switch (start.e1_1) {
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
      var better = new sam$kotlin_Comparator$0_13(tmp_0);
      var best = centers.m(0);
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
  switch (pattern.e1_1) {
    case 0:
      tmp = listOf(0.0);
      break;
    case 1:
      tmp = listOf_0([0.0, tile.ki() / 2]);
      break;
    case 2:
      tmp = listOf_0([0.0, tile.ki() / 3, 2 * tile.ki() / 3]);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function sam$kotlin_Comparator$0_12(function_0) {
  this.zi_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_12).t5 = function (a, b) {
  return this.zi_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_12).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_12).n1 = function () {
  return this.zi_1;
};
protoOf(sam$kotlin_Comparator$0_12).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
};
function sam$kotlin_Comparator$0_13(function_0) {
  this.aj_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_13).t5 = function (a, b) {
  return this.aj_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_13).compare = function (a, b) {
  return this.t5(a, b);
};
protoOf(sam$kotlin_Comparator$0_13).n1 = function () {
  return this.aj_1;
};
protoOf(sam$kotlin_Comparator$0_13).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.n1(), other.n1());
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
  return hashCode_0(this.n1());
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
  return compareKeys(Planner_instance, b.q7_1, a.q7_1);
}
function edges$lo($vertical, r) {
  return $vertical ? r.sc_1 : r.tc_1;
}
function edges$hi($vertical, r) {
  return $vertical ? r.fi() : r.gi();
}
function edges$spanLo($vertical, r) {
  return $vertical ? r.tc_1 : r.sc_1;
}
function edges$spanHi($vertical, r) {
  return $vertical ? r.gi() : r.fi();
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
  var tmp0 = get_indices(a);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.h7_1;
    var last = tmp0.i7_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        // Inline function 'kotlin.math.abs' call
        var x = a.m(it) - b.m(it);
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
    tmp = compareTo(a.m(tmp0_safe_receiver), b.m(tmp0_safe_receiver));
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function Planner() {
  this.nb_1 = 0.5;
  this.ob_1 = 5.0;
}
protoOf(Planner).pb = function (surface, tile, settings) {
  var b = surface.ri();
  var rowShifts_0 = rowShifts(this, tile, settings.yh_1);
  var enough = this.ui(tile);
  var xEdges = this.bj(surface, true);
  var yEdges = this.bj(surface, false);
  if (!settings.zh_1.equals(Start_AUTO_getInstance())) {
    var ox = origin(this, settings.zh_1, b.sc_1, b.uc_1, xEdges, tile.sh_1, tile.ki(), rowShifts_0, enough);
    var oy = origin(this, settings.zh_1, b.tc_1, b.vc_1, yEdges, tile.th_1, tile.li(), listOf(0.0), enough);
    return new Layout(surface, tile, settings, ox, oy, this.cj(surface, tile, settings.yh_1, ox, oy));
  }
  var xs = candidates(this, b.sc_1, b.uc_1, xEdges, tile.sh_1, tile.ki(), rowShifts_0, enough);
  var ys = candidates(this, b.tc_1, b.vc_1, yEdges, tile.th_1, tile.li(), listOf(0.0), enough);
  var best = null;
  var bestKey = null;
  var _iterator__ex2g4s = xs.e();
  while (_iterator__ex2g4s.f()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.g();
    var ox_0 = _destruct__k2r9zo.r7();
    var dx = _destruct__k2r9zo.s7();
    var _iterator__ex2g4s_0 = ys.e();
    while (_iterator__ex2g4s_0.f()) {
      var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.g();
      var oy_0 = _destruct__k2r9zo_0.r7();
      var dy = _destruct__k2r9zo_0.s7();
      var layout = new Layout(surface, tile, settings, ox_0, oy_0, this.cj(surface, tile, settings.yh_1, ox_0, oy_0));
      var tiles = layout.wh().h() + Estimator_instance.bi(layout.xh(), tile, settings.ai_1) | 0;
      var tmp = layout.vi() ? 0.0 : 1.0;
      var tmp_0 = -tiles;
      var tmp0 = layout.si();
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
protoOf(Planner).bj = function (surface, vertical) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var _iterator__ex2g4s = surface.ic_1.e();
  while (_iterator__ex2g4s.f()) {
    var a = _iterator__ex2g4s.g();
    if (!edges$covered(vertical, edges$lo(vertical, a), a, surface.ic_1, false)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Edge(edges$lo(vertical, a), true);
      out.l(element);
    }
    if (!edges$covered(vertical, edges$hi(vertical, a), a, surface.ic_1, true)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new Edge(edges$hi(vertical, a), false);
      out.l(element_0);
    }
  }
  var _iterator__ex2g4s_0 = surface.jc_1.e();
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
protoOf(Planner).yi = function (edge, origin, shift, size, pitch) {
  var rel = mod_0(edge.wi_1 - origin - shift, pitch);
  if (rel < 1.0E-6 || rel >= size - 1.0E-6)
    return size;
  var piece = edge.xi_1 ? size - rel : rel;
  return piece < 5.0 ? size : piece;
};
protoOf(Planner).ui = function (tile) {
  var tmp0 = tile.sh_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = tile.th_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b_0 = Math.min(tmp0, b) / 3;
  return Math.min(50.0, b_0);
};
protoOf(Planner).cj = function (surface, tile, pattern, ox, oy) {
  var b = surface.ri();
  var px = tile.ki();
  var py = tile.li();
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  // Inline function 'kotlin.math.floor' call
  var x = (b.tc_1 - oy) / py;
  var tmp$ret$1 = Math.floor(x);
  var r0 = numberToInt(tmp$ret$1) - 1 | 0;
  // Inline function 'kotlin.math.ceil' call
  var x_0 = (b.gi() - oy) / py;
  var tmp$ret$2 = Math.ceil(x_0);
  var r1 = numberToInt(tmp$ret$2);
  var inductionVariable = r0;
  if (inductionVariable <= r1)
    $l$loop: do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var ty = oy + r * py;
      if (ty >= b.gi() || ty + tile.th_1 <= b.tc_1)
        continue $l$loop;
      var x0 = ox + mod_0(r * pattern.oi_1 * px, px);
      // Inline function 'kotlin.math.floor' call
      var x_1 = (b.sc_1 - x0) / px;
      var tmp$ret$3 = Math.floor(x_1);
      var c0 = numberToInt(tmp$ret$3) - 1 | 0;
      // Inline function 'kotlin.math.ceil' call
      var x_2 = (b.fi() - x0) / px;
      var tmp$ret$4 = Math.ceil(x_2);
      var c1 = numberToInt(tmp$ret$4);
      var inductionVariable_0 = c0;
      if (inductionVariable_0 <= c1)
        $l$loop_1: do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var t = new Rect(x0 + c * px, ty, tile.sh_1, tile.th_1);
          if (t.sc_1 >= b.fi() || t.fi() <= b.sc_1)
            continue $l$loop_1;
          // Inline function 'kotlin.collections.mapNotNull' call
          var tmp0 = surface.ic_1;
          // Inline function 'kotlin.collections.mapNotNullTo' call
          var destination = ArrayList_init_$Create$();
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s = tmp0.e();
          while (_iterator__ex2g4s.f()) {
            var element = _iterator__ex2g4s.g();
            var tmp0_safe_receiver = t.ii(element);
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
            var tmp0_0 = surface.jc_1;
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
                var list = element_2.ji(element_1);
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
          var element_3 = new LaidTile(t, this.dj(pieces));
          out.l(element_3);
        }
         while (!(c === c1));
    }
     while (!(r === r1));
  return out;
};
protoOf(Planner).dj = function (rects) {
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
            var a = list.m(i);
            var c = list.m(j);
            var tmp;
            var tmp_0;
            var tmp_1;
            // Inline function 'kotlin.math.abs' call
            var x = a.sc_1 - c.sc_1;
            if (Math.abs(x) < 1.0E-6) {
              // Inline function 'kotlin.math.abs' call
              var x_0 = a.uc_1 - c.uc_1;
              tmp_1 = Math.abs(x_0) < 1.0E-6;
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              // Inline function 'kotlin.math.abs' call
              var x_1 = a.gi() - c.tc_1;
              tmp_0 = Math.abs(x_1) < 1.0E-6;
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp = new Rect(a.sc_1, a.tc_1, a.uc_1, a.vc_1 + c.vc_1);
            } else {
              var tmp_2;
              var tmp_3;
              // Inline function 'kotlin.math.abs' call
              var x_2 = a.tc_1 - c.tc_1;
              if (Math.abs(x_2) < 1.0E-6) {
                // Inline function 'kotlin.math.abs' call
                var x_3 = a.vc_1 - c.vc_1;
                tmp_3 = Math.abs(x_3) < 1.0E-6;
              } else {
                tmp_3 = false;
              }
              if (tmp_3) {
                // Inline function 'kotlin.math.abs' call
                var x_4 = a.fi() - c.sc_1;
                tmp_2 = Math.abs(x_4) < 1.0E-6;
              } else {
                tmp_2 = false;
              }
              if (tmp_2) {
                tmp = new Rect(a.sc_1, a.tc_1, a.uc_1 + c.uc_1, a.vc_1);
              } else {
                tmp = null;
              }
            }
            var m = tmp;
            if (!(m == null)) {
              // Inline function 'kotlin.comparisons.maxOf' call
              var tmp$ret$6 = Math.max(i, j);
              list.w1(tmp$ret$6);
              // Inline function 'kotlin.comparisons.minOf' call
              var tmp$ret$7 = Math.min(i, j);
              list.w1(tmp$ret$7);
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
protoOf(InternalHashMap).j3 = containsAllEntries;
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
LinearOptimizer_instance = new LinearOptimizer();
Companion_instance_11 = new Companion_11();
EdgeBanding_instance = new EdgeBanding();
PanelOptimizer_instance = new PanelOptimizer();
Shapes_instance = new Shapes();
Estimator_instance = new Estimator();
Companion_instance_12 = new Companion_12();
Companion_instance_13 = new Companion_13();
Planner_instance = new Planner();
//endregion
//region block: exports
export {
  planPanels as planPanels,
  planBars as planBars,
  planTiles as planTiles,
};
//endregion

//# sourceMappingURL=0x-web.mjs.map
