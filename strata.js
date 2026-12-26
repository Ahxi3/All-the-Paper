(()=>{var hu={"issue.version":"Contract version should be 2, got {got}","issue.invalid-shape":"Invalid data structure at {path}","issue.duplicate-grouping":"Grouping {grouping} is duplicated; the later one is ignored","issue.duplicate-group":"Group {group} in grouping {grouping} is duplicated","issue.duplicate-layer":"Layer {layer} is duplicated","issue.unknown-grouping":"Layer {layer} uses grouping {grouping}, which does not exist","issue.duplicate-node":"Node {node} is duplicated (node ids must be unique across all layers)","issue.unknown-layer":"Node {node} is in layer {layer}, which does not exist","issue.unknown-group":"Node {node} refers to group {group} in grouping {grouping}, which does not exist","issue.bad-node-weight":"Weight of node {node} should be between 0 and 1","issue.bad-importance":"Importance of node {node} should be between 0 and 1","issue.deprecated-weight":"{count} node(s) (first: {node}) set weight; it is now called importance (weight still works)","issue.unknown-parent":"Parent {parent} of node {node} does not exist","issue.parent-layer":"Node {node} and its parent {parent} are not in the same layer","issue.parent-cycle":"The parent chain of node {node} loops back to itself","issue.dangling-relation":"Relation {relation} points to a node that does not exist ({node})","issue.duplicate-relation":"Relation {relation} is duplicated","issue.duplicate-relation-implicit":"Two identical relations {relation}: give each an explicit id when the same pair of nodes has several relations of the same type","issue.self-relation":"Relation {relation} connects a node to itself and will not be drawn","issue.bad-relation-weight":"Weight of relation {relation} should be a positive number; treated as 1","issue.bad-label":'The name of {item} should be a string or a language \u2192 string record such as { en: "\u2026" }; the default is used instead',"error.plugin-installed":"Plugin {name} is already installed","error.view-core-key":"View key {key} belongs to the core; plugins cannot register it","error.view-key-taken":"View key {key} is already registered by another plugin","error.webgl-unavailable":"WebGL is not available in this browser or environment, so the 3D view cannot be created","error.locale-builtin":"Locale {locale} is built in and cannot be registered again; use the messages option to override single texts","error.audit-layers":'Cannot audit mappings between layers "{upper}" and "{lower}": give two different layers that exist (or leave both out with at least two layers)',"issue.layout-incomplete":"The injected layout is missing {count} node(s) (first: {node}) or does not match the layers; the layout was computed instead","issue.layout-invalid":"The injected layout is invalid or does not match the layers or anchor; the layout was computed instead","warn.canvas-zero-height":"kgstrata: <StrataCanvas> has zero height, so nothing is visible. Give it (or its parent) a height","label.related":"related to","label.part-of":"part of","ui.layers":"Layers","ui.layer-hide":"Hide {layer}","ui.layer-show":"Show {layer}","ui.layer-hide-title":"Hide this layer","ui.layer-show-title":"Show this layer","ui.layer-changes":"{n} changes in this layer","ui.follow":"Hero follows","ui.follow-title":"The hero switches to whichever layer you select a node in, or the path reaches","ui.hero-mix":"Hero","ui.hero-mix-title":"Drag for a continuous transition between the two layers (setHeroMix)","ui.spread":"Spacing","ui.views":"Camera","ui.overview":"Overview","ui.overlay":"Stack","ui.tip-expand":"{n} inside \xB7 double-click to expand","ui.lens-title":"Nearby nodes ({n})","ui.node-search":"Search nodes","ui.search-layers":"All layers","ui.search-clear":"Clear search","ui.search-close":"Close search","ui.search-back":"Return to previous view","ui.search-hidden":"Hidden layer","ui.search-folded":"Folded node","ui.search-limited":"Child limit reached","ui.search-count":"Results: {n}","ui.search-more":"Show more results","ui.node-details":"Node details","ui.details-back":"Back to {name}","ui.details-close":"Close details","ui.details-links":"Relations","ui.details-maps":"Mappings","ui.details-attrs":"Properties","ui.details-up":"Incoming","ui.details-down":"Outgoing","ui.details-parent":"Parent","ui.details-children":"Children","ui.details-type":"Type","ui.details-name":"Name","ui.details-layer":"Layer","ui.details-group":"Group","ui.details-empty":"No relations","ui.details-filter":"Filter nodes or relations","ui.details-rolled":"{n} rolled-up relations","ui.details-limited":"{n} children hidden by the display limit","ui.explore":"Explore connections","ui.print-counts":"Layers  {layers}     Nodes  {nodes}     Edges  {edges}","ui.explore-all":"All","ui.explore-one":"1 hop","ui.explore-two":"2 hops","ui.explore-path":"Find path","ui.explore-target":"Search visible destinations","ui.explore-retry":"Change destination","ui.explore-none":"No matching path to {name}","ui.explore-shortest":"Shortest path \xB7 {n} hops","ui.explore-direct":"Direct connection \xB7 1 hop","ui.explore-empty":"No visible neighbours","ui.explore-pick":"Waiting for a destination","ui.explore-direction":"Direction","ui.explore-both":"Either way","ui.explore-out":"Outgoing only","ui.explore-in":"Incoming only","ui.explore-types":"All types","ui.explore-no-types":"No types","ui.explore-untyped":"Untyped","ui.explore-contain":"Containment","ui.explore-option":"Path {i} \xB7 {n} hops","ui.explore-single":"Path {i} \xB7 1 hop","ui.explore-compare":"Compare","ui.explore-shared":"Shared nodes: {nodes} \xB7 Edges: {edges}","ui.explore-members":"On paths: {paths}","ui.saved-paths":"Saved paths","ui.saved-empty":"No saved paths","ui.saved-add":"Save path","ui.saved-remove":"Remove saved path","ui.saved-copy":"Copy path link","ui.saved-copied":"Path link copied","ui.saved-export":"Export PNG (2560 \xD7 1440)","ui.saved-exporting":"Rendering image\u2026","ui.saved-failed":"Could not export image","ui.saved-skipped":"Damaged or unsupported paths were skipped and kept in storage.","ui.saved-storage":"Browser storage is unavailable, full or malformed","ui.saved-stale":"This path is invalid or unavailable in this graph","ui.saved-long":"This path is too long for a link","ui.saved-full":"Saved paths limit reached ({n})","ui.saved-close":"Close","ui.explore-limit":"Alternative search limit reached","ui.lens-close":"Close magnifier","ui.lens-search":"Filter nodes","ui.lens-empty":"No matching nodes","ui.lens-more":"Show more ({n} remaining)","ui.lens-expand":"Expand node","ui.lens-collapse":"Collapse node","ui.tip-expand-noun":"{n} {noun} \xB7 double-click to expand","ui.tip-collapse":"Double-click to collapse","ui.paths":"Questions","ui.step-skipped":"This step is in a hidden layer and was skipped","ui.diff-family.added":"Added","ui.diff-family.removed":"Removed","ui.diff-family.content":"Changed","ui.diff-family.structure":"Moved","ui.diff-family.identity":"Merged","ui.diff-layers":"Version","ui.diff-union":"Both","ui.diff-before":"Before","ui.diff-after":"After","ui.diff-play":"Replay","ui.diff-pause":"Pause","ui.diff-timeline":"Replay position","ui.diff-hunks":"Changes","ui.audit-summary":"Audit","ui.audit-relations":"{ok} of {n} relations walk through joins","ui.audit-joins":"{ok} of {n} joins match a relation","ui.audit-group.broken":"Relations that do not walk","ui.audit-group.unmapped-upper":"Not mapped to {lower}","ui.audit-group.unmapped-lower":"Nothing in {upper} maps here","ui.audit-group.unused":"Unused joins","ui.audit-group.via-path":"Joins only a path uses","ui.audit-unreachable":"No join path within {n} hops","ui.audit-blocks":"{n} relations cannot be walked","ui.audit-unused-relation":"No relation between what maps onto its ends","ui.audit-unused-unmapped":"An end has nothing mapped onto it","ui.audit-used-by":"Used by the path of {relation}","ui.audit-used-by-more":"Used by the paths of {relation} and {n} more","ui.audit-more":"{n} more","ui.audit-clean":"No gaps"},cu={en:hu,"zh-CN":{"issue.version":"\u5951\u7EA6\u7248\u672C\u5E94\u4E3A 2\uFF0C\u6536\u5230\u7684\u662F {got}","issue.invalid-shape":"\u6570\u636E\u7ED3\u6784\u6709\u8BEF\uFF1A{path}","issue.duplicate-grouping":"\u5206\u7EC4\u7EF4\u5EA6 {grouping} \u91CD\u590D\u4E86\uFF0C\u540E\u9762\u7684\u4E0D\u7B97","issue.duplicate-group":"\u5206\u7EC4\u7EF4\u5EA6 {grouping} \u91CC\u7684\u7EC4 {group} \u91CD\u590D\u4E86","issue.duplicate-layer":"\u5C42 {layer} \u91CD\u590D\u4E86","issue.unknown-grouping":"\u5C42 {layer} \u7528\u7684\u5206\u7EC4\u7EF4\u5EA6 {grouping} \u4E0D\u5B58\u5728","issue.duplicate-node":"\u8282\u70B9 {node} \u91CD\u590D\u4E86\uFF08\u8282\u70B9\u7684 id \u8981\u5168\u5C40\u552F\u4E00\uFF0C\u8DE8\u5C42\u4E5F\u4E0D\u80FD\u91CD\uFF09","issue.unknown-layer":"\u8282\u70B9 {node} \u6240\u5728\u7684\u5C42 {layer} \u4E0D\u5B58\u5728","issue.unknown-group":"\u8282\u70B9 {node} \u5728\u7EF4\u5EA6 {grouping} \u91CC\u7684\u7EC4 {group} \u4E0D\u5B58\u5728","issue.bad-node-weight":"\u8282\u70B9 {node} \u7684 weight \u5E94\u5728 0 \u5230 1 \u4E4B\u95F4","issue.bad-importance":"\u8282\u70B9 {node} \u7684 importance \u5E94\u5728 0 \u5230 1 \u4E4B\u95F4","issue.deprecated-weight":"\u6709 {count} \u4E2A\u8282\u70B9\uFF08\u7B2C\u4E00\u4E2A\u662F {node}\uFF09\u5199\u7684\u662F weight\uFF1B\u5B83\u6539\u540D\u53EB importance \u4E86\uFF08weight \u7167\u6837\u80FD\u7528\uFF09","issue.unknown-parent":"\u8282\u70B9 {node} \u7684 parent {parent} \u4E0D\u5B58\u5728","issue.parent-layer":"\u8282\u70B9 {node} \u548C\u5B83\u7684 parent {parent} \u4E0D\u5728\u540C\u4E00\u5C42","issue.parent-cycle":"\u8282\u70B9 {node} \u7684 parent \u94FE\u7ED5\u56DE\u4E86\u81EA\u5DF1","issue.dangling-relation":"\u5173\u7CFB {relation} \u6307\u5411\u4E0D\u5B58\u5728\u7684\u8282\u70B9\uFF08{node}\uFF09","issue.duplicate-relation":"\u5173\u7CFB {relation} \u91CD\u590D\u4E86","issue.duplicate-relation-implicit":"\u6709\u4E24\u6761\u4E00\u6837\u7684\u5173\u7CFB {relation}\uFF1A\u540C\u4E00\u5BF9\u8282\u70B9\u4E4B\u95F4\u6709\u51E0\u6761\u540C\u7C7B\u578B\u7684\u5173\u7CFB\u65F6\u8981\u81EA\u5DF1\u5199 id","issue.self-relation":"\u5173\u7CFB {relation} \u4E24\u7AEF\u662F\u540C\u4E00\u4E2A\u8282\u70B9\uFF0C\u4E0D\u4F1A\u753B\u51FA\u6765","issue.bad-relation-weight":"\u5173\u7CFB {relation} \u7684 weight \u5E94\u662F\u6B63\u6570\uFF0C\u6309 1 \u7B97","issue.bad-label":'{item} \u7684\u540D\u5B57\u5E94\u662F\u5B57\u7B26\u4E32\uFF0C\u6216\u8005\u201C\u8BED\u8A00 \u2192 \u5B57\u7B26\u4E32\u201D\u7684\u5BF9\u8C61\uFF08\u5982 { en: "\u2026" }\uFF09\uFF1B\u6539\u7528\u7F3A\u7701\u7684',"error.plugin-installed":"\u63D2\u4EF6 {name} \u5DF2\u7ECF\u88C5\u8FC7\u4E86","error.view-core-key":"\u89C6\u56FE\u72B6\u6001\u7684 {key} \u662F\u6838\u5FC3\u7684\uFF0C\u63D2\u4EF6\u4E0D\u80FD\u767B\u8BB0","error.view-key-taken":"\u89C6\u56FE\u72B6\u6001\u7684 {key} \u5DF2\u7ECF\u6709\u63D2\u4EF6\u767B\u8BB0\u4E86","error.webgl-unavailable":"\u8FD9\u4E2A\u6D4F\u89C8\u5668\uFF08\u6216\u73AF\u5883\uFF09\u62FF\u4E0D\u5230 WebGL\uFF0C\u753B\u4E0D\u4E86 3D \u56FE","error.locale-builtin":"\u8BED\u8A00 {locale} \u662F\u5185\u7F6E\u7684\uFF0C\u4E0D\u80FD\u518D\u767B\u8BB0\uFF1B\u8981\u6539\u4E2A\u522B\u6587\u6848\u8BF7\u7528 messages \u9009\u9879","error.audit-layers":"\u5BA1\u8BA1\u4E0D\u4E86\u201C{upper}\u201D\u548C\u201C{lower}\u201D\u8FD9\u4E24\u5C42\u4E4B\u95F4\u7684\u6620\u5C04\uFF1A\u8981\u7ED9\u4E24\u4E2A\u5B58\u5728\u800C\u4E14\u4E0D\u540C\u7684\u5C42\uFF08\u6216\u8005\u90FD\u4E0D\u7ED9\uFF0C\u6570\u636E\u91CC\u81F3\u5C11\u8981\u6709\u4E24\u5C42\uFF09","issue.layout-incomplete":"\u6CE8\u5165\u7684\u5E03\u5C40\u7F3A\u4E86 {count} \u4E2A\u8282\u70B9\uFF08\u7B2C\u4E00\u4E2A\u662F {node}\uFF09\uFF0C\u6216\u8005\u548C\u5C42\u5BF9\u4E0D\u4E0A\uFF1B\u6539\u4E3A\u81EA\u5DF1\u7B97\u5E03\u5C40","issue.layout-invalid":"\u6CE8\u5165\u7684\u5E03\u5C40\u65E0\u6548\uFF0C\u6216\u8005\u548C\u56FE\u5C42\u3001\u57FA\u51C6\u5C42\u4E0D\u7B26\uFF1B\u6539\u4E3A\u81EA\u5DF1\u7B97\u5E03\u5C40","warn.canvas-zero-height":"kgstrata\uFF1A<StrataCanvas> \u7684\u9AD8\u5EA6\u662F 0\uFF0C\u4EC0\u4E48\u90FD\u770B\u4E0D\u89C1\u3002\u7ED9\u5B83\uFF08\u6216\u5B83\u7684\u7236\u5143\u7D20\uFF09\u4E00\u4E2A\u9AD8\u5EA6","label.related":"\u5173\u8054","label.part-of":"\u5305\u542B\u4E8E","ui.layers":"\u5C42","ui.layer-hide":"\u9690\u85CF{layer}","ui.layer-show":"\u663E\u793A{layer}","ui.layer-hide-title":"\u9690\u85CF\u8FD9\u4E00\u5C42","ui.layer-show-title":"\u663E\u793A\u8FD9\u4E00\u5C42","ui.layer-changes":"\u8FD9\u4E00\u5C42\u6709 {n} \u5904\u53D8\u5316","ui.follow":"\u4E3B\u89D2\u8DDF\u968F","ui.follow-title":"\u9009\u4E2D\u54EA\u4E00\u5C42\u7684\u8282\u70B9\u3001\u8DEF\u5F84\u8D70\u5230\u54EA\u4E00\u5C42\uFF0C\u4E3B\u89D2\u5C31\u6362\u5230\u54EA\u4E00\u5C42","ui.hero-mix":"\u4E3B\u6B21","ui.hero-mix-title":"\u62D6\u52A8\u770B\u4E24\u5C42\u4E4B\u95F4\u7684\u8FDE\u7EED\u8FC7\u6E21\uFF1B\u63A5\u53E3\u662F setHeroMix","ui.spread":"\u5C42\u8DDD","ui.views":"\u955C\u5934","ui.overview":"\u603B\u89C8","ui.overlay":"\u53E0\u770B","ui.tip-expand":"\u5185\u542B {n} \u9879 \xB7 \u53CC\u51FB\u5C55\u5F00","ui.lens-title":"\u9644\u8FD1\u8282\u70B9\uFF08{n}\uFF09","ui.node-search":"\u641C\u7D22\u8282\u70B9","ui.search-layers":"\u5168\u90E8\u56FE\u5C42","ui.search-clear":"\u6E05\u7A7A\u641C\u7D22","ui.search-close":"\u5173\u95ED\u641C\u7D22","ui.search-back":"\u8FD4\u56DE\u5B9A\u4F4D\u524D\u89C6\u56FE","ui.search-hidden":"\u9690\u85CF\u56FE\u5C42","ui.search-folded":"\u6536\u8D77\u7684\u8282\u70B9","ui.search-limited":"\u8D85\u51FA\u5C55\u5F00\u4E0A\u9650","ui.search-count":"{n} \u4E2A\u7ED3\u679C","ui.search-more":"\u663E\u793A\u66F4\u591A\u7ED3\u679C","ui.node-details":"\u8282\u70B9\u8BE6\u60C5","ui.details-back":"\u8FD4\u56DE{name}","ui.details-close":"\u5173\u95ED\u8BE6\u60C5","ui.details-links":"\u5173\u7CFB","ui.details-maps":"\u8DE8\u5C42\u6620\u5C04","ui.details-attrs":"\u5C5E\u6027","ui.details-up":"\u4E0A\u6E38","ui.details-down":"\u4E0B\u6E38","ui.details-parent":"\u7236\u8282\u70B9","ui.details-children":"\u5B50\u8282\u70B9","ui.details-type":"\u7C7B\u578B","ui.details-name":"\u540D\u79F0","ui.details-layer":"\u56FE\u5C42","ui.details-group":"\u5206\u7EC4","ui.details-empty":"\u6682\u65E0\u5173\u7CFB","ui.details-filter":"\u7B5B\u9009\u8282\u70B9\u6216\u5173\u7CFB","ui.details-rolled":"\u6C47\u603B\u4E86 {n} \u6761\u5173\u7CFB","ui.details-limited":"\u53D7\u5C55\u5F00\u4E0A\u9650\u9650\u5236\uFF0C\u53E6\u6709 {n} \u4E2A\u5B50\u8282\u70B9\u672A\u663E\u793A","ui.explore":"\u5173\u7CFB\u63A2\u7D22","ui.print-counts":"{layers} \u4E2A\u56FE\u5C42     {nodes} \u4E2A\u8282\u70B9     {edges} \u6761\u5173\u7CFB","ui.explore-all":"\u5168\u56FE","ui.explore-one":"\u4E00\u8DF3","ui.explore-two":"\u4E24\u8DF3","ui.explore-path":"\u627E\u8DEF\u5F84","ui.explore-target":"\u641C\u7D22\u53EF\u89C1\u7EC8\u70B9","ui.explore-retry":"\u66F4\u6362\u7EC8\u70B9","ui.explore-none":"\u5F53\u524D\u6761\u4EF6\u4E0B\u6CA1\u6709\u901A\u5F80{name}\u7684\u8DEF\u5F84","ui.explore-shortest":"\u6700\u77ED\u8DEF\u5F84 \xB7 {n} \u8DF3","ui.explore-direct":"\u76F4\u63A5\u76F8\u8FDE \xB7 1 \u8DF3","ui.explore-empty":"\u6682\u65E0\u53EF\u89C1\u90BB\u5C45","ui.explore-pick":"\u7B49\u5F85\u9009\u62E9\u7EC8\u70B9","ui.explore-direction":"\u5173\u7CFB\u65B9\u5411","ui.explore-both":"\u4E0D\u9650\u65B9\u5411","ui.explore-out":"\u4EC5\u51FA\u5411","ui.explore-in":"\u4EC5\u5165\u5411","ui.explore-types":"\u5168\u90E8\u7C7B\u578B","ui.explore-no-types":"\u672A\u9009\u7C7B\u578B","ui.explore-untyped":"\u672A\u6307\u5B9A\u7C7B\u578B","ui.explore-contain":"\u7236\u5B50\u5305\u542B","ui.explore-option":"\u8DEF\u5F84 {i} \xB7 {n} \u8DF3","ui.explore-single":"\u8DEF\u5F84 {i} \xB7 1 \u8DF3","ui.explore-compare":"\u5BF9\u6BD4\u8DEF\u5F84","ui.explore-shared":"\u5171\u7528\u8282\u70B9 {nodes} \xB7 \u5171\u7528\u5173\u7CFB {edges}","ui.explore-members":"\u6240\u5C5E\u8DEF\u5F84\uFF1A{paths}","ui.saved-paths":"\u8DEF\u5F84\u6536\u85CF","ui.saved-empty":"\u6682\u65E0\u6536\u85CF\u8DEF\u5F84","ui.saved-add":"\u6536\u85CF\u8DEF\u5F84","ui.saved-remove":"\u53D6\u6D88\u6536\u85CF","ui.saved-copy":"\u590D\u5236\u8DEF\u5F84\u94FE\u63A5","ui.saved-copied":"\u5DF2\u590D\u5236\u8DEF\u5F84\u94FE\u63A5","ui.saved-export":"\u5BFC\u51FA\u9AD8\u6E05 PNG\uFF082560 \xD7 1440\uFF09","ui.saved-exporting":"\u6B63\u5728\u6E32\u67D3\u56FE\u7247\u2026","ui.saved-failed":"\u56FE\u7247\u5BFC\u51FA\u5931\u8D25","ui.saved-skipped":"\u5DF2\u4FDD\u7559\u5E76\u8DF3\u8FC7\u635F\u574F\u6216\u7248\u672C\u4E0D\u652F\u6301\u7684\u8DEF\u5F84\u3002","ui.saved-storage":"\u6D4F\u89C8\u5668\u5B58\u50A8\u4E0D\u53EF\u7528\u3001\u7A7A\u95F4\u4E0D\u8DB3\u6216\u683C\u5F0F\u9519\u8BEF","ui.saved-stale":"\u8DEF\u5F84\u65E0\u6548\u6216\u5728\u5F53\u524D\u56FE\u4E2D\u5DF2\u4E0D\u53EF\u7528","ui.saved-long":"\u8DEF\u5F84\u8FC7\u957F\uFF0C\u65E0\u6CD5\u751F\u6210\u94FE\u63A5","ui.saved-full":"\u6536\u85CF\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650\uFF08{n} \u6761\uFF09","ui.saved-close":"\u5173\u95ED","ui.explore-limit":"\u5907\u9009\u8DEF\u5F84\u641C\u7D22\u5DF2\u8FBE\u4E0A\u9650","ui.lens-close":"\u5173\u95ED\u653E\u5927\u955C","ui.lens-search":"\u7B5B\u9009\u8282\u70B9","ui.lens-empty":"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9","ui.lens-more":"\u663E\u793A\u66F4\u591A\uFF08\u5269\u4F59 {n} \u4E2A\uFF09","ui.lens-expand":"\u5C55\u5F00\u8282\u70B9","ui.lens-collapse":"\u6536\u8D77\u8282\u70B9","ui.tip-expand-noun":"{n} \u4E2A{noun} \xB7 \u53CC\u51FB\u5C55\u5F00","ui.tip-collapse":"\u53CC\u51FB\u6536\u8D77","ui.paths":"\u95EE\u9898","ui.step-skipped":"\u8FD9\u4E00\u6B65\u5728\u9690\u85CF\u7684\u5C42\u91CC\uFF0C\u8DF3\u8FC7\u4E86","ui.diff-family.added":"\u65B0\u589E","ui.diff-family.removed":"\u5220\u9664","ui.diff-family.content":"\u4FEE\u6539","ui.diff-family.structure":"\u8C03\u6574","ui.diff-family.identity":"\u5408\u5E76","ui.diff-layers":"\u7248\u672C","ui.diff-union":"\u53E0\u52A0","ui.diff-before":"\u4E4B\u524D","ui.diff-after":"\u4E4B\u540E","ui.diff-play":"\u56DE\u653E","ui.diff-pause":"\u6682\u505C","ui.diff-timeline":"\u56DE\u653E\u8FDB\u5EA6","ui.diff-hunks":"\u53D8\u5316\u5217\u8868","ui.audit-summary":"\u5BA1\u8BA1","ui.audit-relations":"\u5173\u7CFB {n} \u6761\uFF0C\u8D70\u5F97\u901A {ok} \u6761","ui.audit-joins":"\u5916\u952E {n} \u6761\uFF0C\u6709\u5173\u7CFB\u76F4\u63A5\u5BF9\u5E94 {ok} \u6761","ui.audit-group.broken":"\u8D70\u4E0D\u901A\u7684\u5173\u7CFB","ui.audit-group.unmapped-upper":"\u6CA1\u6620\u5C04\u5230{lower}","ui.audit-group.unmapped-lower":"{upper}\u91CC\u6CA1\u6709\u5BF9\u5E94","ui.audit-group.unused":"\u6CA1\u7528\u5230\u7684\u5916\u952E","ui.audit-group.via-path":"\u53EA\u88AB\u8DEF\u5F84\u7528\u5230\u7684\u5916\u952E","ui.audit-unreachable":"\u4E24\u7AEF\u90FD\u6709\u8868\uFF0C{n} \u8DF3\u5185\u8FDE\u4E0D\u4E0A","ui.audit-blocks":"{n} \u6761\u5173\u7CFB\u56E0\u6B64\u843D\u4E0D\u4E86\u5730","ui.audit-unused-relation":"\u4E24\u5934\u5BF9\u5E94\u7684\u672C\u4F53\u4E4B\u95F4\u6CA1\u6709\u5173\u7CFB","ui.audit-unused-unmapped":"\u6709\u4E00\u5934\u6CA1\u6709\u5BF9\u5E94\u7684\u672C\u4F53","ui.audit-used-by":"\u88AB\u300C{relation}\u300D\u7684\u8DEF\u5F84\u7528\u5230","ui.audit-used-by-more":"\u88AB\u300C{relation}\u300D\u7B49 {total} \u6761\u5173\u7CFB\u7684\u8DEF\u5F84\u7528\u5230","ui.audit-more":"\u8FD8\u6709 {n} \u6761","ui.audit-clean":"\u6CA1\u6709\u7F3A\u53E3"}},ql=new Map,oa=i=>Object.hasOwn(cu,i);function nm(i){return i!==void 0&&(oa(i)||ql.has(i))}function lu(i){return nm(i)?i:"en"}function uu(i){let e=[],t=lu(i);for(;!e.includes(t)&&(e.push(t),!oa(t));)t=lu(ql.get(t)?.fallback);return oa(e[e.length-1])||e.push("en"),e}function di(i,e,t={},n){let s=n&&Object.hasOwn(n,e)?n[e]:void 0;return(typeof s=="string"?s:sm(i,e)).replace(/\{(\w+)\}/g,(r,a)=>Object.hasOwn(t,a)?String(t[a]):r)}function sm(i,e){for(let t of uu(i)){let n=(oa(t)?cu[t]:ql.get(t)?.messages)?.[e];if(typeof n=="string")return n}return hu[e]}function Yl(i){if(typeof i=="string")return!0;if(typeof i!="object"||!i||Array.isArray(i))return!1;let e=Object.values(i);return e.some(t=>typeof t=="string")&&e.every(t=>t===void 0||typeof t=="string")}function la(i,e){if(!Yl(i))return null;if(typeof i=="string")return i;let t=[];e!==void 0&&t.push(e,e.split("-")[0]),t.push(...uu(e));for(let n of t)if(Object.hasOwn(i,n)&&typeof i[n]=="string")return i[n];return Object.values(i).find(n=>typeof n=="string")??null}var Qn=class extends Error{code;constructor(i,e){super(e),this.code=i,this.name="StrataError"}};var $l=class{listeners=new Map;has(i){return!!this.listeners.get(i)?.size}on(i,e){let t=this.listeners.get(i)??new Set;return t.add(e),this.listeners.set(i,t),()=>{t.delete(e)}}emit(i,e){this.listeners.get(i)?.forEach(t=>t(e))}clear(){this.listeners.clear()}},rm=["heroMix","follow","hidden","expanded","selected","group","focus","spread","camera"],du=class{slots=new Map;locale;constructor(i="en"){this.locale=typeof i=="function"?i:()=>i}register(i,e){if(rm.includes(i))throw new Qn("view-core-key",di(this.locale(),"error.view-core-key",{key:i}));if(this.slots.has(i))throw new Qn("view-key-taken",di(this.locale(),"error.view-key-taken",{key:i}));this.slots.set(i,e)}read(){let i={};for(let[e,t]of this.slots)i[e]=t.get();return i}apply(i){for(let[e,t]of this.slots)i[e]!==void 0&&t.set(i[e])}};function Zl(i){if(i&&typeof i=="object"){for(let e of Object.values(i))Zl(e);Object.freeze(i)}return i}var fu=.44,fi=Zl({scheme:"dark",recede:1,highlight:"#ffffff",background:"#070a13",palette:["#58c6ff","#46d8a8","#a590ff","#ecb556","#ee9772","#dd94c2","#78dcec","#bfe86a","#8fa8ff","#e3c08a"],backdrop:{center:"#0e1526",mid:"#080b15",edge:"#030408"},fog:{near:12,far:125},plate:{neutral:"#5c6680",caption:"#8f9bbd"},label:{primary:"#f2f4f9",secondary:"#d5dbe8",halo:"#04060a"},accent:"#9fe6ff",magnitude:[1,1,.98,.95,.92,.88],haloAlpha:[.17,.15,.13,.11,.1,.09],haloSize:[3,3,2.9,2.8,2.7,2.6],tone:{primary:"#7888f0",aligned:"#7888f0"},starWhite:.06,line:"#8b96b4",lineTint:.92,ungrouped:"#aab6d6",diffScheme:"dark",font:'"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',mono:'"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace'}),ua=Zl({...fi,scheme:"light",recede:.4,highlight:"#0d2247",background:"#fcfdff",palette:fi.palette.map(Kl),backdrop:{center:"#ffffff",mid:"#f0f6ff",edge:"#dde9fb"},fog:{near:26,far:190},plate:{neutral:"#8a9cbb",caption:"#55698a"},label:{primary:"#10203e",secondary:"#344966",halo:"#ffffff"},accent:"#2156d8",tone:{primary:"#698cc8",aligned:"#809bc9"},starWhite:0,line:"#5775a6",lineTint:.8,ungrouped:"#6f7b98",diffScheme:"light"});function ha(i,e){if(Array.isArray(e))return[...e];if(typeof e=="object"&&e&&typeof i=="object"&&i&&!Array.isArray(i)){let t={};for(let[n,s]of Object.entries(i))t[n]=ha(s,void 0);for(let[n,s]of Object.entries(e))s!==void 0&&(t[n]=ha(i[n],s));return t}return e===void 0?Array.isArray(i)?[...i]:typeof i=="object"&&i?ha(i,{}):i:e}function Jl(i={}){let e=ha(i.scheme==="light"?ua:fi,i);return i.background===void 0||i.backdrop!==void 0?e:{...e,backdrop:am(e.background)}}function mu(i){let e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(i.trim());if(!e)return null;let t=e[1].length===3?[...e[1]].map(n=>n+n).join(""):e[1];return[0,2,4].map(n=>parseInt(t.slice(n,n+2),16))}function ca(i,e,t){return"#"+i.map(n=>Math.round(n+(e-n)*t).toString(16).padStart(2,"0")).join("")}function am(i){let e=mu(i);if(!e)return{...fi.backdrop};let t=(.2126*e[0]+.7152*e[1]+.0722*e[2])/255<.5;return{center:ca(e,255,t?.04:.5),mid:ca(e,0,0),edge:ca(e,0,t?.55:.06)}}function Kl(i){let e=mu(i);if(!e)return i;let t=f=>(.2126*f[0]+.7152*f[1]+.0722*f[2])/255,[n,s,r]=e.map(f=>f/255),a=Math.max(n,s,r),o=Math.min(n,s,r),l=a-o,h=(a+o)/2;if(l<.02)return t(e)<=.5?i:ca(e,0,1-fu/t(e));let c=((a===n?(s-r)/l%6:a===s?(r-n)/l+2:(n-s)/l+4)*60+360)%360,p=Math.max(0,1-Math.abs(c-50)/40),u=fu+.17*p;if(t(e)<=u+.06)return i;let d=Math.max(l/(1-Math.abs(2*h-1)+1e-6),.68+.3*p),m=f=>{let _=(1-Math.abs(2*f-1))*Math.min(1,d),b=_*(1-Math.abs(c/60%2-1)),S=f-_/2,[M,y,x]=c<60?[_,b,0]:c<120?[b,_,0]:c<180?[0,_,b]:c<240?[0,b,_]:c<300?[b,0,_]:[_,0,b];return[(M+S)*255,(y+S)*255,(x+S)*255]},v=0,g=h;for(let f=0;f<20;f++){let _=(v+g)/2;t(m(_))>u?g=_:v=_}return"#"+m(v).map(f=>Math.round(Math.min(255,Math.max(0,f))).toString(16).padStart(2,"0")).join("")}var ii=Math.PI*2;function Xs(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296}function ln(i){return i=(i+Math.PI)%ii,i<0&&(i+=ii),i-Math.PI}function jl(i){if(i.length===0)return null;let e=0,t=0;for(let n of i)e+=n.x,t+=n.z;return{x:e/i.length,z:t/i.length}}function gu(i){return 1-.001**(1/i)}function pu(i,e,t){let n=e.x-i.x,s=e.z-i.z;if(Math.abs(n)>=t||Math.abs(s)>=t)return!1;let r=Math.hypot(n,s);if(r>=t)return!1;if(r<1e-9){let h=Xs(i.id+"|"+e.id)*ii;n=Math.cos(h),s=Math.sin(h),r=0}else n/=r,s/=r;let a=t-r,o=i.pinned?0:e.pinned?1:.5,l=1-o;return i.x-=n*a*o,i.z-=s*a*o,e.x+=n*a*l,e.z+=s*a*l,!0}function xu(i,e,t){if(i.length<192||!t){for(let l=0;l<i.length;l++)for(let h=l+1;h<i.length;h++)i[l].pinned&&i[h].pinned||pu(i[l],i[h],e(l,h));return}let n=(l,h)=>(l&65535)<<16|h&65535,s=l=>n(Math.floor(l.x/t),Math.floor(l.z/t)),r=new Map,a=(l,h)=>{let c=r.get(l);c?c.push(h):r.set(l,[h])};for(let l=0;l<i.length;l++)a(s(i[l]),l);let o=[];for(let l=0;l<i.length;l++){let h=i[l],c=l;for(;c<i.length-1;){let p=Math.floor(h.x/t),u=Math.floor(h.z/t);o.length=0;for(let d=-1;d<=1;d++)for(let m=-1;m<=1;m++){let v=r.get(n(p+d,u+m));if(v)for(let g of v)g>c&&o.push(g)}o.sort((d,m)=>d-m),c=i.length;for(let d of o){let m=i[d];if(h.pinned&&m.pinned)continue;let v=s(m);if(!pu(h,m,e(l,d)))continue;let g=s(m);if(g!==v){let f=r.get(v);f.splice(f.indexOf(d),1),a(g,d)}if(s(h)!==n(p,u)){c=d;break}}}}}function om(i){let e=typeof i.importance=="number"&&Number.isFinite(i.importance)?i.importance:typeof i.weight=="number"&&Number.isFinite(i.weight)?i.weight:void 0;return e===void 0?void 0:Math.min(1,Math.max(0,e))}function Ql(i,e){let t=new Map,n=i.map(a=>e(a.id)).sort((a,o)=>a-o),s=n.length,r=new Map;for(let a=0;a<s;){let o=a;for(;o+1<s&&n[o+1]===n[a];)o++;r.set(n[a],s===1?1:(a+o)/2/(s-1)),a=o+1}for(let a of i)t.set(a.id,om(a)??r.get(e(a.id)));return t}var lm=.2,hm=1.1,cm=.17,um=.6,vu=.7,dm=20,fm=.8;function eh(i,e,t){let n=new Set(i.map(d=>d.id)),s=i.length>0?t(i[0].id):"",r=new Map,a=new Set;for(let d of e.links)for(let[m,v]of[[d.source,d.target],[d.target,d.source]]){if(!n.has(m))continue;let g=t(v),f=r.get(m);f?f.add(g):r.set(m,new Set([g]))}for(let d of e.layers)for(let m of d.edges??[])n.has(m.source)&&t(m.target)!==s&&a.add(m.source),n.has(m.target)&&t(m.source)!==s&&a.add(m.target);let o=new Map;for(let d of r.values())for(let m of d)o.set(m,(o.get(m)??0)+1);let l=(d,m)=>o.get(d)-o.get(m)||(d<m?1:d>m?-1:0),h=new Map,c=[],p=[];for(let d of i){let m=r.get(d.id);if(m){let v=[...m].reduce((f,_)=>l(f,_)>=0?f:_),g=h.get(v);g?g.push(d.id):h.set(v,[d.id])}else a.has(d.id)?c.push(d.id):p.push(d.id)}let u=[...h].map(([d,m])=>({target:d,ids:m}));return u.sort((d,m)=>m.ids.length-d.ids.length||(d.target<m.target?-1:+(d.target>m.target))),{mapped:u,keys:c,rest:p}}function pm(i,e,t,n,s,r,a=[],o=vu){let l=Math.hypot(i,e)>1e-6?Math.atan2(e,i):Math.PI/2,h=o/2,c=(d,m)=>a.every(v=>d+n+h<=v.x||v.x+v.w+h<=d||m+s+h<=v.z||v.z+v.h+h<=m),p={x:i+t+o,z:e-s/2,w:n,h:s},u=1/0;for(let d=0;d<8;d++){let m=(d%2==1?1:-1)*Math.ceil(d/2)*(ii/8),v=ln(l+m),g=Math.cos(v),f=Math.sin(v),_=t+o+n/2*Math.abs(g)+s/2*Math.abs(f),b=_,S=Math.max(o/2,.05);for(let T=0;T<400&&!c(i+g*b-n/2,e+f*b-s/2);T++)b+=S;let M=i+g*b-n/2,y=e+f*b-s/2;if(!c(M,y))continue;let x=0;for(let T of r){let E=Math.max(M-T.x,0,T.x-(M+n)),I=Math.max(y-T.z,0,T.z-(y+s));Math.hypot(E,I)<T.r+fm&&x++}let w=x*10+Math.abs(m)+(b-_);w<u&&(u=w,p={x:M,z:y,w:n,h:s})}return p}function da(i,e){let t=new Map(i.nodes),n=[...i.radii],s=new Map(i.linkClass),r=new Map(e.groups.map((p,u)=>[p.id,u])),a=new Map,o=new Map,l=new Map,h=p=>l.set(p,(l.get(p)??0)+1);for(let p of e.layers){for(let u of p.nodes)o.set(u.id,u.group),u.parent!==void 0&&a.set(u.id,u.parent);for(let u of p.edges??[])h(u.source),h(u.target)}for(let p of e.links)h(p.source),h(p.target);let c=p=>{let u=p;for(let d=a.get(u);d!==void 0;d=a.get(u))u=d;return u};e.layers.forEach((p,u)=>{let d=new Map;for(let f of p.nodes){if(f.parent===void 0)continue;let _=d.get(f.parent);_?_.push(f):d.set(f.parent,[f])}let m=[],v=new Map;for(let f of i.nodes.values())f.layer===u&&f.depth===0&&m.push(f);let g=[...d.keys()];for(;g.length>0;){let f=g.filter(_=>t.has(_));if(f.length===0)break;g=g.filter(_=>!t.has(_));for(let _ of f){let b=t.get(_),S=d.get(_),M=new Map(S.map(ae=>[ae.id,ae])),y=Ql(S,ae=>l.get(ae)??0),x=eh(S,e,c),w=new Map;for(let ae of x.mapped){let X=r.get(o.get(ae.target)??"")??-1;for(let W of ae.ids)w.set(W,X)}for(let ae of x.keys)w.set(ae,b.group);let T=[...x.mapped.flatMap(ae=>ae.ids),...x.keys,...x.rest],E=.6**b.depth,I=hm*E,L=ae=>(M.get(ae).label.length*cm+um)*E,P=T.reduce((ae,X)=>ae+L(X),0)/T.length,U=Math.min(T.length,dm,Math.max(6,Math.ceil(Math.sqrt(T.length*P/I)))),z=Math.ceil(T.length/U),H=[];for(let ae=0;ae<z;ae++)H.push(Math.max(1.2*E,...T.slice(ae*U,(ae+1)*U).map(L)));let N=H.reduce((ae,X)=>ae+X,0),D=U*I,F=[];for(let ae=a.get(_);ae!==void 0;ae=a.get(ae)){let X=v.get(ae);X&&F.push(X)}let B=pm(b.x,b.z,b.r,N,D,m.filter(ae=>ae.id!==_),F,vu*E);v.set(_,B);let re=lm*.8**b.depth,j=B.x;T.forEach((ae,X)=>{let W=Math.floor(X/U);X>0&&X%U===0&&(j+=H[W-1]);let V=M.get(ae),Q=j+H[W]/2,K=B.z+(X-W*U+.5)*I,le=V.group===void 0?void 0:r.get(V.group);t.set(ae,{id:ae,layer:u,x:Q,z:K,r:re,group:le??w.get(ae)??-1,depth:b.depth+1,degree:l.get(ae)??0,importance:y.get(ae),blocks:b.blocks}),n[u]=Math.max(n[u]??0,Math.hypot(Q,K)+re+2.5)})}}});for(let p of e.links){if(s.has(p.id))continue;let u=i.linkClass.get(`${c(p.source)}|${p.type??""}|${c(p.target)}`);u&&s.set(p.id,u)}return{...i,nodes:t,radii:n,linkClass:s}}var yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zu=0,Rh=1,Ju=2;var _r=1,Ku=2,As=3,bn=0,Zt=1,Jt=2,Qi=0,hi=1,gi=2,Ph=3,Ih=4,ju=5;var Vn=100,Qu=101,ed=102,td=103,id=104,nd=200,sd=201,rd=202,ad=203,Lh=204,Nh=205,od=206,ld=207,hd=208,cd=209,ud=210,dd=211,fd=212,pd=213,md=214,Ha=0,Wa=1,Xa=2,ms=3,qa=4,Ya=5,$a=6,Za=7,Dh=0,gd=1,xd=2,xi=0,yr=1,Mr=2,br=3,Sr=4,wr=5,Tr=6,Ar=7;var Fh=300,en=301,Sn=302,Er=303,Cr=304,Ja=1e3,Di=1001,Ka=1002,_t=1003,vo=1004;var Uh=1005;var Et=1006,vd=1007;var Hn=1008;var ci=1009,Oh=1010,Bh=1011,Es=1012,_o=1013,Ci=1014,Vt=1015,Rt=1016,yo=1017,Mo=1018,Wn=1020,kh=35902,zh=35899,Gh=1021,Vh=1022,ei=1023,Oi=1026,zi=1027,bo=1028,So=1029,wn=1030,wo=1031;var To=1033,Rr=33776,Pr=33777,Ir=33778,Lr=33779,Ao=35840,Eo=35841,Co=35842,Ro=35843,Po=36196,Io=37492,Lo=37496,No=37488,Do=37489,Nr=37490,Fo=37491,Uo=37808,Oo=37809,Bo=37810,ko=37811,zo=37812,Go=37813,Vo=37814,Ho=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,$o=37820,Zo=37821,Jo=36492,Ko=36494,jo=36495,Qo=36283,el=36284,Dr=36285,tl=36286;var er=2300,ja=2301,Ga=2302,bh=2303,Sh=2400,wh=2401,Th=2402;var _d=3200;var Hh=0,yd=1,vi="",Ft="srgb",tr="srgb-linear",ir="linear",at="srgb";var Va=7680;var Md=519,bd=512,Sd=513,wd=514,Wh=515,Td=516,Ad=517,Xh=518,qh=519,Ed=35044,Yh=35048;var $h="300 es",mi=2e3,nr=2001;function mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gm.Float16Array=Float16Array);function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=sr("canvas");return i.style.display="block",i}var _u={},gs=null;function Zh(...i){let e="THREE."+i.shift();gs?gs("log",e,...i):console.log(e,...i)}function Rd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=Rd(i);let e="THREE."+i.shift();if(gs)gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Rd(i);let e="THREE."+i.shift();if(gs)gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fi(...i){let e=i.join(" ");e in _u||(_u[e]=!0,He(...i))}function Pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Id={[Ha]:Ha,[Xa]:$a,[qa]:qa,[ms]:Ya,[Wa]:Wa,[$a]:Xa,[Za]:Za,[Ya]:ms},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=1234567,js=Math.PI/180,xs=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Jh(i,e){return(i%e+e)%e}function vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _m(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function ym(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function Mm(i,e=1){return e-Math.abs(Jh(i,e*2)-e)}function bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tm(i,e){return i+Math.random()*(e-i)}function Am(i){return i*(.5-Math.random())}function Em(i){i!==void 0&&(yu=i);let e=yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cm(i){return i*js}function Rm(i){return i*xs}function Pm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Im(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Fr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),c=a((e+n)/2),p=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*c,l*p,l*u,o*h);break;case"YZY":i.set(l*u,o*c,l*p,o*h);break;case"ZXZ":i.set(l*p,l*u,o*c,o*h);break;case"XZX":i.set(o*c,l*m,l*d,o*h);break;case"YXY":i.set(l*d,o*c,l*m,o*h);break;case"ZYZ":i.set(l*m,l*d,o*c,o*h);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jh={DEG2RAD:js,RAD2DEG:xs,generateUUID:Cs,clamp:Qe,euclideanModulo:Jh,mapLinear:vm,inverseLerp:_m,lerp:Qs,damp:ym,pingpong:Mm,smoothstep:bm,smootherstep:Sm,randInt:wm,randFloat:Tm,randFloatSpread:Am,seededRandom:Em,degToRad:Cm,radToDeg:Rm,isPowerOfTwo:Pm,ceilPowerOfTwo:Im,floorPowerOfTwo:Fr,setQuaternionFromProperEuler:Lm,normalize:Nd,denormalize:Ld},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],p=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(p!==v||l!==u||h!==d||c!==m){let g=l*u+h*d+c*m+p*v;g<0&&(u=-u,d=-d,m=-m,v=-v,g=-g);let f=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);f=Math.sin(f*_)/b,o=Math.sin(o*_)/b,l=l*f+u*o,h=h*f+d*o,c=c*f+m*o,p=p*f+v*o}else{l=l*f+u*o,h=h*f+d*o,c=c*f+m*o,p=p*f+v*o;let _=1/Math.sqrt(l*l+h*h+c*c+p*p);l*=_,h*=_,c*=_,p*=_}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],p=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+c*p+l*d-h*u,e[t+1]=l*m+c*u+h*p-o*d,e[t+2]=h*m+c*d+o*u-l*p,e[t+3]=c*m-o*p-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),p=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*c*p+h*d*m,this._y=h*d*p-u*c*m,this._z=h*c*m+u*d*p,this._w=h*c*p-u*d*m;break;case"YXZ":this._x=u*c*p+h*d*m,this._y=h*d*p-u*c*m,this._z=h*c*m-u*d*p,this._w=h*c*p+u*d*m;break;case"ZXY":this._x=u*c*p-h*d*m,this._y=h*d*p+u*c*m,this._z=h*c*m+u*d*p,this._w=h*c*p-u*d*m;break;case"ZYX":this._x=u*c*p-h*d*m,this._y=h*d*p+u*c*m,this._z=h*c*m-u*d*p,this._w=h*c*p+u*d*m;break;case"YZX":this._x=u*c*p+h*d*m,this._y=h*d*p+u*c*m,this._z=h*c*m-u*d*p,this._w=h*c*p-u*d*m;break;case"XZY":this._x=u*c*p-h*d*m,this._y=h*d*p-u*c*m,this._z=h*c*m+u*d*p,this._w=h*c*p+u*d*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],p=t[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),c=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*h+a*p-o*c,this.y=n+l*c+o*h-r*p,this.z=s+l*p+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new Y,Mu=new ai,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],p=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],f=s[6],_=s[1],b=s[4],S=s[7],M=s[2],y=s[5],x=s[8];return r[0]=a*v+o*_+l*M,r[3]=a*g+o*b+l*y,r[6]=a*f+o*S+l*x,r[1]=h*v+c*_+p*M,r[4]=h*g+c*b+p*y,r[7]=h*f+c*S+p*x,r[2]=u*v+d*_+m*M,r[5]=u*g+d*b+m*y,r[8]=u*f+d*S+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=c*a-o*h,u=o*l-c*r,d=h*r-a*l,m=t*p+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=p*v,e[1]=(s*h-c*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(c*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-h*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new qe,bu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:ir,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:at,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var tt=Nm();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=sr("canvas")),es.width=e.width,es.height=e.height;let s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Fm=0,sh=new Y,$t=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=Et,a=Hn,o=ei,l=ci,h=i.DEFAULT_ANISOTROPY,c=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Cs(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ja:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ja:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Fh;$t.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],c=l[4],p=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(c-u)<.01&&Math.abs(p-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(p+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,S=(d+1)/2,M=(f+1)/2,y=(c+u)/4,x=(p+v)/4,w=(m+g)/4;return b>S&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=x/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(p-v)*(p-v)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(p-v)/_,this.z=(u-c)/_,this.w=Math.acos((h+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},St=class extends eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,h,c,p,u,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,c,p,u,d,m,v,g)}set(e,t,n,s,r,a,o,l,h,c,p,u,d,m,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=p,f[14]=u,f[3]=d,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*c,d=a*p,m=o*c,v=o*p;t[0]=l*c,t[4]=-l*p,t[8]=h,t[1]=d+m*h,t[5]=u-v*h,t[9]=-o*l,t[2]=v-u*h,t[6]=m+d*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*c,d=l*p,m=h*c,v=h*p;t[0]=u+v*o,t[4]=m*o-d,t[8]=a*h,t[1]=a*p,t[5]=a*c,t[9]=-o,t[2]=d*o-m,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*c,d=l*p,m=h*c,v=h*p;t[0]=u-v*o,t[4]=-a*p,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*c,t[9]=v-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*c,d=a*p,m=o*c,v=o*p;t[0]=l*c,t[4]=m*h-d,t[8]=u*h+v,t[1]=l*p,t[5]=v*h+u,t[9]=d*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*h,m=o*l,v=o*h;t[0]=l*c,t[4]=v-u*p,t[8]=m*p+d,t[1]=p,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=d*p+m,t[10]=u-v*p}else if(e.order==="XZY"){let u=a*l,d=a*h,m=o*l,v=o*h;t[0]=l*c,t[4]=-p,t[8]=h*c,t[1]=u*p+v,t[5]=a*c,t[9]=d*p-m,t[2]=m*p-d,t[6]=o*c,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Om)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),hn.crossVectors(n,ni),hn.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),hn.crossVectors(n,ni)),hn.normalize(),fa.crossVectors(ni,hn),s[0]=hn.x,s[4]=fa.x,s[8]=ni.x,s[1]=hn.y,s[5]=fa.y,s[9]=ni.y,s[2]=hn.z,s[6]=fa.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],p=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],f=n[14],_=n[3],b=n[7],S=n[11],M=n[15],y=s[0],x=s[4],w=s[8],T=s[12],E=s[1],I=s[5],L=s[9],P=s[13],U=s[2],z=s[6],H=s[10],N=s[14],D=s[3],F=s[7],B=s[11],re=s[15];return r[0]=a*y+o*E+l*U+h*D,r[4]=a*x+o*I+l*z+h*F,r[8]=a*w+o*L+l*H+h*B,r[12]=a*T+o*P+l*N+h*re,r[1]=c*y+p*E+u*U+d*D,r[5]=c*x+p*I+u*z+d*F,r[9]=c*w+p*L+u*H+d*B,r[13]=c*T+p*P+u*N+d*re,r[2]=m*y+v*E+g*U+f*D,r[6]=m*x+v*I+g*z+f*F,r[10]=m*w+v*L+g*H+f*B,r[14]=m*T+v*P+g*N+f*re,r[3]=_*y+b*E+S*U+M*D,r[7]=_*x+b*I+S*z+M*F,r[11]=_*w+b*L+S*H+M*B,r[15]=_*T+b*P+S*N+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],p=e[6],u=e[10],d=e[14],m=e[3],v=e[7],g=e[11],f=e[15],_=l*d-h*u,b=o*d-h*p,S=o*u-l*p,M=a*d-h*c,y=a*u-l*c,x=a*p-o*c;return t*(v*_-g*b+f*S)-n*(m*_-g*M+f*y)+s*(m*b-v*M+f*x)-r*(m*S-v*y+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],u=e[10],d=e[11],m=e[12],v=e[13],g=e[14],f=e[15],_=t*o-n*a,b=t*l-s*a,S=t*h-r*a,M=n*l-s*o,y=n*h-r*o,x=s*h-r*l,w=c*v-p*m,T=c*g-u*m,E=c*f-d*m,I=p*g-u*v,L=p*f-d*v,P=u*f-d*g,U=_*P-b*L+S*I+M*E-y*T+x*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=(o*P-l*L+h*I)*z,e[1]=(s*L-n*P-r*I)*z,e[2]=(v*x-g*y+f*M)*z,e[3]=(u*y-p*x-d*M)*z,e[4]=(l*E-a*P-h*T)*z,e[5]=(t*P-s*E+r*T)*z,e[6]=(g*S-m*x-f*b)*z,e[7]=(c*x-u*S+d*b)*z,e[8]=(a*L-o*E+h*w)*z,e[9]=(n*E-t*L-r*w)*z,e[10]=(m*y-v*S+f*_)*z,e[11]=(p*S-c*y-d*_)*z,e[12]=(o*T-a*I-l*w)*z,e[13]=(t*I-n*T+s*w)*z,e[14]=(v*b-m*M-g*_)*z,e[15]=(c*M-p*b+u*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,p=o+o,u=r*h,d=r*c,m=r*p,v=a*c,g=a*p,f=o*p,_=l*h,b=l*c,S=l*p,M=n.x,y=n.y,x=n.z;return s[0]=(1-(v+f))*M,s[1]=(d+S)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(u+f))*y,s[6]=(g+_)*y,s[7]=0,s[8]=(m+b)*x,s[9]=(g-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let h=1/a,c=1/o,p=1/l;return bi.elements[0]*=h,bi.elements[1]*=h,bi.elements[2]*=h,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=p,bi.elements[9]*=p,bi.elements[10]*=p,t.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mi,l=!1){let h=this.elements,c=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===mi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===nr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=p,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mi,l=!1){let h=this.elements,c=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===mi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===nr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=p,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new Y,bi=new pt,Um=new Y(0,0,0),Om=new Y(1,1,1),hn=new Y,fa=new Y,ni=new Y,wu=new pt,Tu=new ai,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0,Au=new Y,is=new ai,Hi=new pt,pa=new Y,qs=new Y,km=new Y,zm=new ai,Eu=new Y(1,0,0),Cu=new Y(0,1,0),Ru=new Y(0,0,1),Pu={type:"added"},Gm={type:"removed"},ns={type:"childadded",child:null},rh={type:"childremoved",child:null},ah=!0,oh=!0,oi=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new fn,n=new ai,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=oh,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(qs,pa,this.up):Hi.lookAt(pa,qs,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Hi),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),ns.child=e,this.dispatchEvent(ns),ns.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh=e}};oi.DEFAULT_UP=new Y(0,1,0);var Ui=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),f=this._getHandJoint(h,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=c.position.distanceTo(p.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Dn={h:0,s:0,l:0};function lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Jh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lh(a,r,e+1/3),this.g=lh(a,r,e),this.b=lh(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return tt.workingToColorSpace(zt.copy(this),e),Math.round(Qe(zt.r*255,0,255))*65536+Math.round(Qe(zt.g*255,0,255))*256+Math.round(Qe(zt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=c<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ft){tt.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Dn),Si.s===0&&(Si.h=Dn.h),Dn.s===0&&(Dn.h=Si.h);let n=Qs(Si.h,Dn.h,t),s=Qs(Si.s,Dn.s,t),r=Qs(Si.l,Dn.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ie;Ie.NAMES=Dd;var kn=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new Y,Wi=new Y,hh=new Y,Xi=new Y,ss=new Y,rs=new Y,Iu=new Y,ch=new Y,uh=new Y,dh=new Y,fh=new ut,ph=new ut,mh=new ut,or=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),Wi.subVectors(n,t),hh.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Wi),l=wi.dot(hh),h=Wi.dot(Wi),c=Wi.dot(hh),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(h*l-o*c)*u,m=(a*c-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return fh.setScalar(0),ph.setScalar(0),mh.setScalar(0),fh.fromBufferAttribute(e,t),ph.fromBufferAttribute(e,n),mh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(ph,r.y),a.addScaledVector(mh,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),Wi.subVectors(e,t),wi.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),wi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),ch.subVectors(e,n);let l=ss.dot(ch),h=rs.dot(ch);if(l<=0&&h<=0)return t.copy(n);uh.subVectors(e,s);let c=ss.dot(uh),p=rs.dot(uh);if(c>=0&&p<=c)return t.copy(s);let u=l*p-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(n).addScaledVector(ss,a);dh.subVectors(e,r);let d=ss.dot(dh),m=rs.dot(dh);if(m>=0&&d<=m)return t.copy(r);let v=d*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(n).addScaledVector(rs,o);let g=c*m-d*p;if(g<=0&&p-c>=0&&d-m>=0)return Iu.subVectors(r,s),o=(p-c)/(p-c+(d-m)),t.copy(s).addScaledVector(Iu,o);let f=1/(g+v+u);return a=v*f,o=u*f,t.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ys),ga.subVectors(this.max,Ys),as.subVectors(e.a,Ys),os.subVectors(e.b,Ys),ls.subVectors(e.c,Ys),!gh(Hm,as,os,ls,ga)))return!1;cn.subVectors(os,as),un.subVectors(ls,os),Fn.subVectors(as,ls);let t=[0,-cn.z,cn.y,0,-un.z,un.y,0,-Fn.z,Fn.y,cn.z,0,-cn.x,un.z,0,-un.x,Fn.z,0,-Fn.x,-cn.y,cn.x,0,-un.y,un.x,0,-Fn.y,Fn.x,0];return gh(t,as,os,ls,ga)?(xa.crossVectors(cn,un),t=[xa.x,xa.y,xa.z],gh(t,as,os,ls,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ti=new Y,ma=new Bi,as=new Y,os=new Y,ls=new Y,cn=new Y,un=new Y,Fn=new Y,Ys=new Y,ga=new Y,xa=new Y,Un=new Y,Hm=[1,0,0,0,1,0,0,0,1];function gh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Un.fromArray(i,r);let o=s.x*Math.abs(Un.x)+s.y*Math.abs(Un.y)+s.z*Math.abs(Un.z),l=e.dot(Un),h=t.dot(Un),c=n.dot(Un);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var At=new Y,va=new Ee,Wm=0,Yt=class extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ed,this.updateRanges=[],this.gpuType=Vt,this.version=0,this._normalizationScale=e!==void 0?Kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}};var lr=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hr=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xm=new Bi,$s=new Y,xh=new Y,Zi=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(xh)),this.expandByPoint($s.copy(e.center).sub(xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qm=0,pi=new pt,vh=new oi,hs=new Y,si=new Bi,Zs=new Bi,Li=new Y,_a=new Y,ya=new Y,Gt=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?hr:lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return vh.lookAt(e),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,si.min),ya.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(_a),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(_a.addVectors(si.min,Zs.min),ya.addVectors(si.max,Zs.max),si.expandByPoint(_a),si.expandByPoint(ya)):(si.expandByPoint(Zs.min),si.expandByPoint(Zs.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Li.fromBufferAttribute(o,h),l&&(hs.fromBufferAttribute(e,h),Li.add(hs)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new Y,l[T]=new Y;let c=new Y,p=new Y,u=new Y,d=new Ee,m=new Ee,v=new Ee,g=new Y,f=new Y;function _(T,E,I){h[T]=h[E]=h[I]=1,c.fromBufferAttribute(n,T),p.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),p.sub(c),u.sub(c),m.sub(d),v.sub(d);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(g.copy(p).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(L),f.copy(u).multiplyScalar(m.x).addScaledVector(p,-v.x).multiplyScalar(L),o[T].add(g),o[E].add(g),o[I].add(g),l[T].add(f),l[E].add(f),l[I].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,E=b.length;T<E;++T){let I=b[T],L=I.start,P=I.count;for(let U=L,z=Math.min(e.count,L+P);U<z;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new Y,M=new Y,y=new Y,x=new Y;function w(T){y.fromBufferAttribute(s,T),x.copy(y);let E=o[T];S.copy(E),S.sub(y.multiplyScalar(y.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),M.crossVectors(x,E);let L=M.dot(l[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,L)}for(let T=0,E=n.count;T<E;++T)h[T]&&w(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,h=new Y,c=new Y,p=new Y;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,p=o.normalized,u=new h.constructor(l.length*c),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*c;for(let f=0;f<c;f++)u[m++]=h[d++]}return new Yt(u,c,p)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,p=h.length;c<p;c++){let u=h[c],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,u=h.length;p<u;p++){let d=h[p];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],p=r[h];for(let u=0,d=p.length;u<d;u++)c.push(p[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _h=new Y,Ym=new Y,$m=new qe,ri=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$m.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zm=0,pn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=hi,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Nh,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yi=new Y,yh=new Y,Ma=new Y,ba=new Y,zn=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yh.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),ba.copy(this.origin).sub(yh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ma),o=ba.dot(this.direction),l=-ba.dot(Ma),h=ba.lengthSq(),c=Math.abs(1-a*a),p,u,d,m;if(c>0)if(p=a*l-o,u=a*o-l,m=r*c,p>=0)if(u>=-m)if(u<=m){let v=1/c;p*=v,u*=v,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+h}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+h;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+h;else u<=-m?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+h):u<=m?(p=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+h);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(yh).addScaledVector(Ma,u),d}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,p=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,f=n.x-a.x,_=n.y-a.y,b=n.z-a.z,S=Math.abs(l),M=Math.abs(h),y=Math.abs(c),x,w,T,E,I,L,P,U,z,H,N,D;if(S>=M&&S>=y?(T=l,L=p,z=m,D=f,l>=0?(x=h,w=c,E=u,I=d,P=v,U=g,H=_,N=b):(x=c,w=h,E=d,I=u,P=g,U=v,H=b,N=_)):M>=y?(T=h,L=u,z=v,D=_,h>=0?(x=c,w=l,E=d,I=p,P=g,U=m,H=b,N=f):(x=l,w=c,E=p,I=d,P=m,U=g,H=f,N=b)):(T=c,L=d,z=g,D=b,c>=0?(x=l,w=h,E=p,I=u,P=m,U=v,H=f,N=_):(x=h,w=l,E=u,I=p,P=v,U=m,H=_,N=f)),T===0)return null;let F=x/T,B=w/T,re=1/T,j=E-F*L,ae=I-B*L,X=P-F*z,W=U-B*z,V=H-F*D,Q=N-B*D,K=V*W-Q*X,le=j*Q-ae*V,ge=X*ae-W*j;if(s){if(K<0||le<0||ge<0)return null}else if((K<0||le<0||ge<0)&&(K>0||le>0||ge>0))return null;let se=K+le+ge;if(se===0)return null;let Me=re*(K*L+le*z+ge*D);return(se>0?Me<0:Me>0)?null:this.at(Me/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lu=new pt,On=new zn,Sa=new Zi,Nu=new Y,wa=new Y,Ta=new Y,Aa=new Y,Du=new Y,Fu=new Y,Uu=new Y,Ea=new Ee,Ca=new Ee,Ra=new Ee,Mh=new ut,Pa=new ut,Ou=new Y,Ia=new Y,wt=class extends oi{constructor(e=new Gt,t=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Pa.setScalar(0);for(let h=0,c=a.length;h<c;h++){let p=l[h];p!==0&&(Mh.fromBufferAttribute(a[h],t),o?Pa.addScaledVector(Mh,p):Pa.addScaledVector(Mh.sub(n),p))}n.add(Pa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),On.copy(e.ray).recast(e.near),!(Sa.containsPoint(On.origin)===!1&&(On.intersectSphere(Sa,Nu)===null||On.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Lu.copy(r).invert(),On.copy(e.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,On)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],f=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,M=b;S<M;S+=3){let y=o.getX(S),x=o.getX(S+1),w=o.getX(S+2);s=La(this,f,e,n,h,c,p,y,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,f=v;g<f;g+=3){let _=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=La(this,a,e,n,h,c,p,_,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],f=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,M=b;S<M;S+=3){let y=S,x=S+1,w=S+2;s=La(this,f,e,n,h,c,p,y,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,f=v;g<f;g+=3){let _=g,b=g+1,S=g+2;s=La(this,a,e,n,h,c,p,_,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Jm(i,e,t,n,s,r,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bn,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ia);return h<t.near||h>t.far?null:{distance:h,point:Ia.clone(),object:i}}function La(i,e,t,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,wa),i.getVertexAttribute("position",l,Ta),i.getVertexAttribute("position",h,Aa);let c=Jm(i,e,t,n,wa,Ta,Aa,Ou);if(c){let p=new Y;or.getBarycoord(Ou,wa,Ta,Aa,p),s&&(i.getVertexAttribute("uv",o,Ea),i.getVertexAttribute("uv",l,Ca),i.getVertexAttribute("uv",h,Ra),c.uv=new Ee().addScaledVector(Ea,p.x).addScaledVector(Ca,p.y).addScaledVector(Ra,p.z)),r&&(i.getVertexAttribute("uv1",o,Ea),i.getVertexAttribute("uv1",l,Ca),i.getVertexAttribute("uv1",h,Ra),c.uv1=new Ee().addScaledVector(Ea,p.x).addScaledVector(Ca,p.y).addScaledVector(Ra,p.z)),a&&(i.getVertexAttribute("normal",o,Du),i.getVertexAttribute("normal",l,Fu),i.getVertexAttribute("normal",h,Uu),c.normal=new Y().addScaledVector(Du,p.x).addScaledVector(Fu,p.y).addScaledVector(Uu,p.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new Y,materialIndex:0};or.getNormal(wa,Ta,Aa,u.normal),c.face=u,c.barycoord=p}return c}var mn=class extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,h=_t,c=_t,p,u){super(null,a,o,l,h,c,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new pt,Bu=new pt,Na=[],ku=new Bi,Km=new pt,Js=new wt,Ks=new Zi,ys=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),ku.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Ks.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),Bu.multiplyMatrices(n,cs),Js.matrixWorld=Bu,Js.raycast(e,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,t.push(l)}Na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(s*this.count),s,this.count,bo,Vt));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bn=new Zi,jm=new Ee(.5,.5),Da=new Y,Gn=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],p=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],f=r[11],_=r[12],b=r[13],S=r[14],M=r[15];if(s[0].setComponents(h-a,d-c,f-m,M-_).normalize(),s[1].setComponents(h+a,d+c,f+m,M+_).normalize(),s[2].setComponents(h+o,d+p,f+v,M+b).normalize(),s[3].setComponents(h-o,d-p,f-v,M-b).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(h-l,d-u,f-g,M-S).normalize();else if(s[4].setComponents(h-l,d-u,f-g,M-S).normalize(),t===mi)s[5].setComponents(h+l,d+u,f+g,M+S).normalize();else if(t===nr)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){Bn.center.set(0,0,0);let t=jm.distanceTo(e.center);return Bn.radius=.7071067811865476+t,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zu=new pt,io=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gn),n[s].setFromProjectionMatrix(zu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var no=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gu=new pt,Ah=new zn,Fa=new Zi,Ua=new Y,cr=class extends oi{constructor(e=new Gt,t=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;Gu.copy(s).invert(),Ah.copy(e.ray).applyMatrix4(Gu);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,v=d;m<v;m++){let g=h.getX(m);Ua.fromBufferAttribute(p,g),Vu(Ua,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let m=u,v=d;m<v;m++)Ua.fromBufferAttribute(p,m),Vu(Ua,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vu(i,e,t,n,s,r,a){let o=Ah.distanceSqToPoint(i);if(o<t){let l=new Y;Ah.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ur=class extends $t{constructor(e=[],t=en,n,s,r,a,o,l,h,c){super(e,t,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ki=class extends $t{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends $t{constructor(e,t,n=Ci,s,r,a,o=_t,l=_t,h,c=Oi,p=1){if(c!==Oi&&c!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends ji{constructor(e,t=Ci,n=en,s,r,a=_t,o=_t,l,h=Oi){let c={width:e,height:e,depth:1},p=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ms=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],p=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(p,2));function m(v,g,f,_,b,S,M,y,x,w,T){let E=S/x,I=M/w,L=S/2,P=M/2,U=y/2,z=x+1,H=w+1,N=0,D=0,F=new Y;for(let B=0;B<H;B++){let re=B*I-P;for(let j=0;j<z;j++){let ae=j*E-L;F[v]=ae*_,F[g]=re*b,F[f]=U,h.push(F.x,F.y,F.z),F[v]=0,F[g]=0,F[f]=y>0?1:-1,c.push(F.x,F.y,F.z),p.push(j/x),p.push(1-B/w),N+=1}}for(let B=0;B<w;B++)for(let re=0;re<x;re++){let j=u+re+z*B,ae=u+re+z*(B+1),X=u+(re+1)+z*(B+1),W=u+(re+1)+z*B;l.push(j,ae,W),l.push(ae,X,W),D+=6}o.addGroup(d,D,T),d+=D,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ki=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,p=e/o,u=t/l,d=[],m=[],v=[],g=[];for(let f=0;f<c;f++){let _=f*u-a;for(let b=0;b<h;b++){let S=b*p-r;m.push(S,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let b=_+h*f,S=_+h*(f+1),M=_+1+h*(f+1),y=_+1+h*f;d.push(b,S,y),d.push(S,M,y)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Xn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hu(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=Xn(i[t]);for(let s in n)e[s]=n[s]}return e}function Hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var tn={clone:Xn,merge:Ht},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xn(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bs=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var so=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ro=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;i:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break i}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break i}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends gn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wh:r=e,o=2*t-n;break;case Th:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:a=e,l=2*n-t;break;case Th:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,f=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,b=(-1-d)*g+(1.5+d)*v+.5*m,S=d*g-d*v;for(let M=0;M!==o;++M)r[M]=f*a[c+M]+_*a[h+M]+b*a[l+M]+S*a[p+M];return r}},oo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(n-t)/(s-t),p=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*p+a[l+u]*c;return r}},lo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends gn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let m=(n-t)/(s-t),v=1-m;for(let g=0;g!==o;++g)r[g]=a[h+g]*v+a[l+g]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let v=a[h+m],g=a[l+m],f=d*u+m*2,_=p[f],b=p[f+1],S=e*u+m*2,M=c[S],y=c[S+1],x=ng(n,t,_,M,s);r[m]=Fd(x,v,b,y,g)}return r}};function Fd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ig(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ng(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Fd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ig(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case bh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xm(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ve("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let p=o*n,u=p-n,d=p+n;for(let m=0;m!==n;++m){let v=t[p+m];if(v!==t[u+m]||v!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=ja;var xn=class extends li{constructor(e,t,n){super(e,t,n)}};xn.prototype.ValueTypeName="bool";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=er;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="color";var uo=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="number";var fo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)ai.slerpFlat(r,0,a,h-o,a,h,l);return r}},pr=class extends li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var vn=class extends li{constructor(e,t,n){super(e,t,n)}};vn.prototype.ValueTypeName="string";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=er;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return h.push(c,p),this},this.removeHandler=function(c){let p=h.indexOf(c);return p!==-1&&h.splice(p,2),this},this.getHandler=function(c){for(let p=0,u=h.length;p<u;p+=2){let d=h[p],m=h[p+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new mo,go=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=new Y,ka=new ai,Ni=new Y,mr=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,ka,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ba,ka,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},dn=new Y,qu=new Ee,Yu=new Ee,qt=class extends mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dn.x,dn.y).multiplyScalar(-e/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dn.x,dn.y).multiplyScalar(-e/dn.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Yu),t.subVectors(Yu,qu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _n=class extends mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var gr=class extends Gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ds=-90,fs=1,Ss=class extends oi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(ds,fs,e,t);s.layers=this.layers,this.add(s);let r=new qt(ds,fs,e,t);r.layers=this.layers,this.add(r);let a=new qt(ds,fs,e,t);a.layers=this.layers,this.add(a);let o=new qt(ds,fs,e,t);o.layers=this.layers,this.add(o);let l=new qt(ds,fs,e,t);l.layers=this.layers,this.add(l);let h=new qt(ds,fs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(p,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xo=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function sg(){this._document.hidden===!1&&this.reset()}var ec="\\[\\]\\.:\\/",rg=new RegExp("["+ec+"]","g"),tc="[^"+ec+"]",ag="[^"+ec.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",tc),lg=/(WCOD+)?/.source.replace("WCOD",ag),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),ug=new RegExp("^"+og+lg+hg+cg+"$"),dg=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],Eh=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(e){let t=ug.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(t.objectIndex)||za.includes(s)||za.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Eh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);var ws=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ch=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},$u=new Ee,Ts=class{constructor(e=new Ee(1/0,1/0),t=new Ee(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$u.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$u).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var vr=class extends Ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ic(i,e,t,n){let s=fg(n);switch(t){case Gh:return i*e;case bo:return i*e/s.components*s.byteLength;case So:return i*e/s.components*s.byteLength;case wn:return i*e*2/s.components*s.byteLength;case wo:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case To:return i*e*4/s.components*s.byteLength;case Rr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ro:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Po:case Io:case No:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Nr:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jo:case Ko:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dr:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fg(i){switch(i){case ci:case Oh:return{byteLength:1,components:1};case Es:case Bh:case Rt:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case Ci:case _o:case Vt:return{byteLength:4,components:1};case kh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pg(i){let e=new WeakMap;function t(l,h){let c=l.array,p=l.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,p),l.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let p=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,p);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];i.bufferSubData(c,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,d0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,f0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Rx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ux=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:xg,alphamap_pars_fragment:vg,alphatest_fragment:_g,alphatest_pars_fragment:yg,aomap_fragment:Mg,aomap_pars_fragment:bg,batching_pars_vertex:Sg,batching_vertex:wg,begin_vertex:Tg,beginnormal_vertex:Ag,bsdfs:Eg,iridescence_fragment:Cg,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Ng,color_fragment:Dg,color_pars_fragment:Fg,color_pars_vertex:Ug,color_vertex:Og,common:Bg,defaultnormal_vertex:kg,displacementmap_pars_vertex:zg,displacementmap_vertex:Gg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Hg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:$g,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:a0,envmap_vertex:Jg,fog_vertex:Kg,fog_pars_vertex:jg,fog_fragment:Qg,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:i0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:h0,lights_phong_pars_fragment:c0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:y0,map_fragment:M0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:E0,morphcolor_vertex:C0,morphnormal_vertex:R0,morphtarget_pars_vertex:P0,morphtarget_vertex:I0,normal_fragment_begin:L0,normal_fragment_maps:N0,normal_pars_fragment:D0,normal_pars_vertex:F0,normal_vertex:U0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:K0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:ix,skinnormal_vertex:nx,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ax,tonemapping_pars_fragment:ox,transmission_fragment:lx,transmission_pars_fragment:hx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:dx,worldpos_vertex:fx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:xx,cube_vert:vx,cube_frag:_x,depth_vert:yx,depth_frag:Mx,distance_vert:bx,distance_frag:Sx,equirect_vert:wx,equirect_frag:Tx,linedashed_vert:Ax,linedashed_frag:Ex,meshbasic_vert:Cx,meshbasic_frag:Rx,meshlambert_vert:Px,meshlambert_frag:Ix,meshmatcap_vert:Lx,meshmatcap_frag:Nx,meshnormal_vert:Dx,meshnormal_frag:Fx,meshphong_vert:Ux,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:kx,meshtoon_vert:zx,meshtoon_frag:Gx,points_vert:Vx,points_frag:Hx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:qx,sprite_frag:Yx},Br=class extends St{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ms(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Xn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Qi});r.uniforms.tEquirect.value=t;let a=new wt(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Et),new Ss(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new wt(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===en||e.mapping===Sn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rl(i,e,t){return new Br(i,{minFilter:Hn,generateMipmaps:e,type:Rt,colorSpace:tr,depthBuffer:t})}function Ps(i,e,t){return new xt({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Zt,blending:Qi,depthTest:!1,depthWrite:!1})}function Od(i){return Ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bd(i){return Ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $x=256,kd=256,Zx=512,rc=class{constructor(e){this._cubeMapGenerator=new sl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fr(6/r),16),$x),o=Math.min(2*a,kd),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rl(a,!1,!1),n.texture.minFilter=Et);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jx());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===en||e.mapping===Sn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fr(s),kd),Zx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jx(){return Ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Vi={basic:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ht([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ht([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ht([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ht([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ht([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ht([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ht([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ht([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Ht([we.common,we.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Ht([we.lights,we.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Vi.physical={uniforms:Ht([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var il={r:0,b:0,g:0},Kx=new pt,af=new qe;af.set(-1,0,0,0,1,0,0,0,1);function jx(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,h,c=null,p=0,u=null,d=new WeakMap,m=null;function v(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let x=y.mapping;(x===en||x===Sn||x===Er||x===Cr)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(M):y=e.get(y)}return y}function g(M){let y=M.background,x=d.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(M,x));let w=M.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==w){let T=y.image;if(!(T&&(y.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new rc(i)),x.renderTarget=m.fromTexture(y,w,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function f(M){let y=!1,x=v(M);x===null?b(a,o):x&&x.isColor&&(b(x,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,y){let x=v(y);x&&x.isCubeTexture?(h===void 0&&(h=new wt(new Ms(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Xn(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(af),h.material.toneMapped=tt.getTransfer(x.colorSpace)!==at,(c!==x||p!==x.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=x,p=x.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new wt(new ki(2,2),new xt({name:"BackgroundMaterial",uniforms:Xn(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||p!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=x,p=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,y){M.getRGB(il,Qh(i)),t.buffers.color.setClear(il.r,il.g,il.b,y,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:f,addToRenderList:_,dispose:S}}function Qx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,L,P,U,z){let H=!1,N=p(I,U,P,L);r!==N&&(r=N,h(r.object)),H=d(I,U,P,z),H&&m(I,U,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(I,L,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function h(I){return i.bindVertexArray(I)}function c(I){return i.deleteVertexArray(I)}function p(I,L,P,U){let z=U.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let N=I.isInstancedMesh===!0?I.id:0,D=H[N];D===void 0&&(D={},H[N]=D);let F=D[P.id];F===void 0&&(F={},D[P.id]=F);let B=F[z];return B===void 0&&(B=u(l()),F[z]=B),B}function u(I){let L=[],P=[],U=[];for(let z=0;z<t;z++)L[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:I,attributes:{},index:null}}function d(I,L,P,U){let z=r.attributes,H=L.attributes,N=0,D=P.getAttributes();for(let F in D)if(D[F].location>=0){let re=z[F],j=H[F];if(j===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),re===void 0||re.attribute!==j||j&&re.data!==j.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function m(I,L,P,U){let z={},H=L.attributes,N=0,D=P.getAttributes();for(let F in D)if(D[F].location>=0){let re=H[F];re===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let j={};j.attribute=re,re&&re.data&&(j.data=re.data),z[F]=j,N++}r.attributes=z,r.attributesNum=N,r.index=U}function v(){let I=r.newAttributes;for(let L=0,P=I.length;L<P;L++)I[L]=0}function g(I){f(I,0)}function f(I,L){let P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),z[I]!==L&&(i.vertexAttribDivisor(I,L),z[I]=L)}function _(){let I=r.newAttributes,L=r.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==I[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function b(I,L,P,U,z,H,N){N===!0?i.vertexAttribIPointer(I,L,P,z,H):i.vertexAttribPointer(I,L,P,U,z,H)}function S(I,L,P,U){v();let z=U.attributes,H=P.getAttributes(),N=L.defaultAttributeValues;for(let D in H){let F=H[D];if(F.location>=0){let B=z[D];if(B===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),B!==void 0){let re=B.normalized,j=B.itemSize,ae=e.get(B);if(ae===void 0)continue;let X=ae.buffer,W=ae.type,V=ae.bytesPerElement,Q=W===i.INT||W===i.UNSIGNED_INT||B.gpuType===_o;if(B.isInterleavedBufferAttribute){let K=B.data,le=K.isInterleavedBuffer===!0?K.stride:K.itemSize,ge=B.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let se=0;se<F.locationSize;se++)f(F.location+se,K.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let se=0;se<F.locationSize;se++)g(F.location+se);i.bindBuffer(i.ARRAY_BUFFER,X);for(let se=0;se<F.locationSize;se++)b(F.location+se,j/F.locationSize,W,re,le*V,(ge+j/F.locationSize*se)*V,Q)}else{if(B.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)f(F.location+K,B.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let K=0;K<F.locationSize;K++)g(F.location+K);i.bindBuffer(i.ARRAY_BUFFER,X);for(let K=0;K<F.locationSize;K++)b(F.location+K,j/F.locationSize,W,re,j*V,j/F.locationSize*K*V,Q)}}else if(N!==void 0){let re=N[D];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(F.location,re);break;case 3:i.vertexAttrib3fv(F.location,re);break;case 4:i.vertexAttrib4fv(F.location,re);break;default:i.vertexAttrib1fv(F.location,re)}}}}_()}function M(){T();for(let I in n){let L=n[I];for(let P in L){let U=L[P];for(let z in U){let H=U[z];for(let N in H)c(H[N].object),delete H[N];delete U[z]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let P in L){let U=L[P];for(let z in U){let H=U[z];for(let N in H)c(H[N].object),delete H[N];delete U[z]}}delete n[I.id]}function x(I){for(let L in n){let P=n[L];for(let U in P){let z=P[U];if(z[I.id]===void 0)continue;let H=z[I.id];for(let N in H)c(H[N].object),delete H[N];delete z[I.id]}}}function w(I){for(let L in n){let P=n[L],U=I.isInstancedMesh===!0?I.id:0,z=P[U];if(z!==void 0){for(let H in z){let N=z[H];for(let D in N)c(N[D].object),delete N[D];delete z[H]}delete P[U],Object.keys(P).length===0&&delete n[L]}}}function T(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function ev(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),t.update(h,n,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Rt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ci&&x!==Vt&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(He("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:M,samples:y}}function iv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=c(p,u,0)},this.setState=function(p,u,d){let m=p.clippingPlanes,v=p.clipIntersection,g=p.clipShadows,f=i.get(p);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{let _=r?0:n,b=_*4,S=f.clippingState||null;l.value=S,S=c(m,u,b,d);for(let M=0;M!==b;++M)S[M]=t[M];f.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(p,u,d,m){let v=p!==null?p.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let f=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,S=d;b!==v;++b,S+=4)a.copy(p[b]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var zd=256,nv=3,sv=20,of=256,lf=16,rv=3,av=new Y,ov=new Ie,al=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=av}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ov));let g=new Ss(n,s,c);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zd,Fr(e))}_fromTexture(e,t){e.mapping===en||e.mapping===Sn?this._setSize(e.image.length===0?zd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rl(e,!1,!1),n=Math.log2(e)-nv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lv(),this._integrationMaterial=hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-rv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function lv(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hv(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cv(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function uv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Er||d===Cr)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Br(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",h),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Er||d===Cr,v=d===en||d===Sn;if(m||v){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new al(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new al(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,d){return d===Er?u.mapping=en:d===Cr&&(u.mapping=Sn),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function dv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function fv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function h(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function c(m){let v=m.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function p(m){let v=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,b=g.count>=65535?hr:lr,S=new b(Math.ceil(_/3)*6,1),M=S.array;if(v!==null){let x=v.array;f=v.version;for(let w=0,T=0;w<_;w+=3){let E=x[w+0],I=x[w+1],L=x[w+2];M[T++]=E,M[T++]=I,M[T++]=I,M[T++]=L,M[T++]=L,M[T++]=E}}else{f=g.version;for(let x=0,w=0;x<_;x+=3){let T=x+0,E=x+1,I=x+2;M[w++]=T,M[w++]=E,M[w++]=E,M[w++]=I,M[w++]=I,M[w++]=T}}S.version=f;let y=r.get(m);y&&e.remove(y),r.set(m,S)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&p(m)}else p(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function pv(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function h(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*a,d),t.update(u,n,d))}function c(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function mv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gv(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==p){let T=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let S=o.attributes.position.count*b,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*M*4*p),x=new rr(y,S,M,p);x.type=Vt,x.needsUpdate=!0;let w=b*4;for(let E=0;E<p;E++){let I=g[E],L=f[E],P=_[E],U=S*M*4*E;for(let z=0;z<I.count;z++){let H=z*w;d===!0&&(s.fromBufferAttribute(I,z),y[U+H+0]=s.x,y[U+H+1]=s.y,y[U+H+2]=s.z,y[U+H+3]=0),m===!0&&(s.fromBufferAttribute(L,z),y[U+H+4]=s.x,y[U+H+5]=s.y,y[U+H+6]=s.z,y[U+H+7]=0),v===!0&&(s.fromBufferAttribute(P,z),y[U+H+8]=s.x,y[U+H+9]=s.y,y[U+H+10]=s.z,y[U+H+11]=P.itemSize===4?s.w:1)}}u={count:p,texture:x,size:new Ee(S,M)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xv(i,e,t,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,p=h.geometry,u=e.get(h,p);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}var vv={[yr]:"LINEAR_TONE_MAPPING",[Mr]:"REINHARD_TONE_MAPPING",[br]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[Tr]:"AGX_TONE_MAPPING",[Ar]:"NEUTRAL_TONE_MAPPING",[wr]:"CUSTOM_TONE_MAPPING"};function _v(i,e,t,n,s,r){let a=new St(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Gt;c.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new bt([0,2,0,0,2,0],2));let p=new bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new wt(c,p),d=new _n(-1,1,1,-1,0,1),m=null,v=null,g=!1,f,_=null,b=[],S=!1,M=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let w=0;w<b.length;w++){let T=b[w];T.setSize&&T.setSize(y,x)}},this.setEffects=function(y){b=y,S=b.length>0&&b[0].isRenderPass===!0;let x=a.width,w=a.height;b.length>0&&o===null&&(o=new St(x,w,{type:Rt,depthBuffer:!1,stencilBuffer:!1}),l=new St(x,w,{type:Rt,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(E=>E.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&h===null&&(h=new ji(x,w),r===!0&&(h.format=zi,h.type=Wn)),a.dispose(),a.depthTexture=T?h:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let E=0;E<b.length;E++){let I=b[E];I.setSize&&I.setSize(x,w),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(y,x){if(g||y.toneMapping===xi&&b.length===0)return!1;if(_=x,x!==null){let w=x.width,T=x.height;(a.width!==w||a.height!==T)&&this.setSize(w,T)}return S===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=xi,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=f,g=!0;let x=performance.now(),w=(x-M)/1e3;M=x;let T=a,E=o;for(let I=0;I<b.length;I++){let L=b[I];L.enabled!==!1&&(L.render(y,E,T,w),L.needsSwap!==!1&&(T=E,E=E===o?l:o))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,p.defines={},tt.getTransfer(m)===at&&(p.defines.SRGB_TRANSFER="");let I=vv[v];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(_),y.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var hf=new $t,cf=new ji(1,1),uf=new dr(1),df=new rr,ff=new to,pf=new ur,Gd=[],Vd=[],Hd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function Is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=Vd[e];t===void 0&&(t=new Int32Array(e),Vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),It(t,n)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),It(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Hd.set(n),i.uniformMatrix4fv(this.addr,!1,Hd),It(t,n)}}function Ev(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function cl(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cl(cf):r=hf,t.setTexture2D(e||r,s)}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cl(uf):r=pf,t.setTextureCube(e||r,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function kv(i){switch(i){case 5126:return yv;case 35664:return Mv;case 35665:return bv;case 35666:return Sv;case 35674:return wv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Nv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function zv(i,e){i.uniform1fv(this.addr,e)}function Gv(i,e){let t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function Vv(i,e){let t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function Hv(i,e){let t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function Wv(i,e){let t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xv(i,e){let t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qv(i,e){let t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yv(i,e){i.uniform1iv(this.addr,e)}function $v(i,e){i.uniform2iv(this.addr,e)}function Zv(i,e){i.uniform3iv(this.addr,e)}function Jv(i,e){i.uniform4iv(this.addr,e)}function Kv(i,e){i.uniform1uiv(this.addr,e)}function jv(i,e){i.uniform2uiv(this.addr,e)}function Qv(i,e){i.uniform3uiv(this.addr,e)}function e_(i,e){i.uniform4uiv(this.addr,e)}function t_(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cl(cf):a=hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ff,r[a])}function n_(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cl(uf):a=pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||df,r[a])}function r_(i){switch(i){case 5126:return zv;case 35664:return Gv;case 35665:return Vv;case 35666:return Hv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return $v;case 35668:case 35672:return Zv;case 35669:case 35673:return Jv;case 5125:return Kv;case 36294:return jv;case 36295:return Qv;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return s_}}var ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function qd(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),a=nc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){qd(t,h===void 0?new ac(o,i,e):new oc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new lc(o),qd(t,p)),t=p}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);a_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var o_=37297,l_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $d=new qe;function c_(i){tt._getMatrix($d,tt.workingColorSpace,i);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case ir:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),o)}else return r}function u_(i,e){let t=c_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d_={[yr]:"Linear",[Mr]:"Reinhard",[br]:"Cineon",[Sr]:"ACESFilmic",[Tr]:"AgX",[Ar]:"Neutral",[wr]:"Custom"};function f_(i,e){let t=d_[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new Y;function p_(){tt.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Or(i){return i!==""}function Jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(v_,__)}function __(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hc(t)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(y_,M_)}function M_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var b_={[_r]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function S_(i){return b_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w_={[Sn]:"ENVMAP_MODE_REFRACTION"};function T_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A_={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function E_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=S_(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=T_(t),p=E_(t),u=m_(t),d=g_(r),m=s.createProgram(),v,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Or).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Or).join(`
`),g.length>0&&(g+=`
`)):(v=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),g=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==xi?f_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),a=hc(a),a=Jd(a,t),a=Kd(a,t),o=hc(o),o=Jd(o,t),o=Kd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=f+v+a,b=f+g+o,S=Yd(s,s.VERTEX_SHADER,_),M=Yd(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(M)||"",U=I.trim(),z=L.trim(),H=P.trim(),N=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,M);else{let F=Zd(s,S,"vertex"),B=Zd(s,M,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+F+`
`+B)}else U!==""?He("WebGLProgram: Program Info Log:",U):(z===""||H==="")&&(D=!1);D&&(E.diagnostics={runnable:N,programLog:U,vertexShader:{log:z,prefix:v},fragmentShader:{log:H,prefix:g}})}s.deleteShader(S),s.deleteShader(M),x=new Rs(s,m),w=x_(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,o_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=M,this}var R_=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uc(e),t.set(e,n)),n}},uc=class{constructor(e){this.id=R_++,this.code=e,this.usedTimes=0}};function P_(i){return i===wn||i===Nr||i===Dr}function I_(i,e,t,n,s,r){let a=new ar,o=new cc,l=new Set,h=[],c=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,T,E,I,L){let P=E.fog,U=I.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||z,H),D=u[x.type],F=n.precision;x.precision!==null&&(F=n.getMaxPrecision(x.precision),F!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let B=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=B!==void 0?B.length:0,j=0;U.morphAttributes.position!==void 0&&(j=1),U.morphAttributes.normal!==void 0&&(j=2),U.morphAttributes.color!==void 0&&(j=3);let ae,X,W,V;if(D){let Se=Vi[D];ae=Se.vertexShader,X=Se.fragmentShader}else{ae=x.vertexShader,X=x.fragmentShader;let Se=o.getVertexShaderStage(x),Je=o.getFragmentShaderStage(x);o.update(x,Se,Je),W=Se.id,V=Je.id}let Q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),le=I.isInstancedMesh===!0,ge=I.isBatchedMesh===!0,se=!!x.map,Me=!!x.matcap,ye=!!N,Ae=ye&&N.isPMREMTexture===!0,ke=!!x.aoMap,it=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,Le=!!x.normalMap,vt=!!x.displacementMap,We=!!x.emissiveMap,Ze=!!x.metalnessMap,yt=!!x.roughnessMap,dt=x.anisotropy>0,k=x.clearcoat>0,st=x.diffuseRoughness>0,Be=x.dispersion>0,ze=x.retroreflectivity>0,ue=x.iridescence>0,je=x.sheen>0,Fe=x.transmission>0,Oe=dt&&!!x.anisotropyMap,R=k&&!!x.clearcoatMap,A=k&&!!x.clearcoatNormalMap,q=k&&!!x.clearcoatRoughnessMap,oe=st&&!!x.diffuseRoughnessMap,te=ue&&!!x.iridescenceMap,fe=ue&&!!x.iridescenceThicknessMap,pe=je&&!!x.sheenColorMap,ie=je&&!!x.sheenRoughnessMap,ne=!!x.specularMap,me=!!x.specularColorMap,Ce=!!x.specularIntensityMap,O=Fe&&!!x.transmissionMap,ee=Fe&&!!x.thicknessMap,he=!!x.gradientMap,de=!!x.alphaMap,_e=x.alphaTest>0,be=!!x.alphaHash,Ge=!!x.extensions,ce=xi;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Ye=Ae?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,De={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:ae,fragmentShader:X,defines:x.defines,customVertexShaderID:W,customFragmentShaderID:V,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:ge,batchingColor:ge&&I._colorsTexture!==null,instancing:le,instancingColor:le&&I.instanceColor!==null,instancingMorph:le&&I.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:Me,envMap:ye,envMapMode:ye&&N.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?Ye.length-1:null,envMapSize:Ae?Ye[0].width:null,aoMap:ke,lightMap:it,bumpMap:ht,normalMap:Le,displacementMap:vt,emissiveMap:We,normalMapObjectSpace:Le&&x.normalMapType===yd,normalMapTangentSpace:Le&&x.normalMapType===Hh,packedNormalMap:Le&&x.normalMapType===Hh&&P_(x.normalMap.format),metalnessMap:Ze,roughnessMap:yt,anisotropy:dt,anisotropyMap:Oe,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:st,diffuseRoughnessMap:oe,dispersion:Be,retroreflection:ze,iridescence:ue,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:je,sheenColorMap:pe,sheenRoughnessMap:ie,specularMap:ne,specularColorMap:me,specularIntensityMap:Ce,transmission:Fe,transmissionMap:O,thicknessMap:ee,gradientMap:he,opaque:x.transparent===!1&&x.blending===hi&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:_e,alphaHash:be,combine:x.combine,mapUv:se&&d(x.map.channel),aoMapUv:ke&&d(x.aoMap.channel),lightMapUv:it&&d(x.lightMap.channel),bumpMapUv:ht&&d(x.bumpMap.channel),normalMapUv:Le&&d(x.normalMap.channel),displacementMapUv:vt&&d(x.displacementMap.channel),emissiveMapUv:We&&d(x.emissiveMap.channel),metalnessMapUv:Ze&&d(x.metalnessMap.channel),roughnessMapUv:yt&&d(x.roughnessMap.channel),anisotropyMapUv:Oe&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(x.sheenRoughnessMap.channel),specularMapUv:ne&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:Ce&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:ee&&d(x.thicknessMap.channel),alphaMapUv:de&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Le||dt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(se||de),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:K,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:We&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)w.push(T),w.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(g(w,x),f(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function f(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=u[x.type],T;if(w){let E=Vi[w];T=tn.clone(E.uniforms)}else T=x.uniforms;return T}function b(x,w){let T=c.get(w);return T!==void 0?++T.usedTimes:(T=new C_(i,w,x,s),h.push(T),c.set(w,T)),T}function S(x){if(--x.usedTimes===0){let w=h.indexOf(x);h[w]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:M,programs:h,dispose:y}}function L_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,v,g,f){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:f},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=f),e++,_}function l(u,d,m,v,g,f,_){_.reversedDepth===!0&&(g=-g);let b=o(u,d,m,v,g,f);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function h(u,d,m,v,g,f){let _=o(u,d,m,v,g,f);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function c(u,d){t.length>1&&t.sort(u||N_),n.length>1&&n.sort(d||ef),s.length>1&&s.sort(d||ef)}function p(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:p,sort:c}}function D_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tf,i.set(n,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function F_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Ie};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O_=0;function B_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k_(i){let e=new F_,t=U_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new pt,a=new pt;function o(h){let c=0,p=0,u=0,d=0,m=0,v=0,g=0,f=0,_=0,b=0,S=0,M=0,y=0,x=0,w=0,T=0;h.sort(B_);for(let I=0,L=h.length;I<L;I++){let P=h[I],U=P.color,z=P.intensity,H=P.distance,N=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===wn?N=P.shadow.map.texture:N=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=U.r*z,p+=U.g*z,u+=U.b*z;else if(P.isSunLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=N;let re=F.getViewportCount();for(let j=0;j<re;j++)n.sunShadowMatrix[v+j]=F.getMatrix(j),n.sunShadowCascade[v+j]=F._cascadeData[j];v+=re,m++}n.sun[d]=D,d++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.directionalShadow[g]=B,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=P.shadow.matrix,M++}n.directional[g]=D,g++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(U).multiplyScalar(z),D.distance=H,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[_]=D;let F=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,F.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=F.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=N,x++}_++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(U).multiplyScalar(z),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=D,b++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let F=P.shadow,B=t.get(P);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,n.pointShadow[f]=B,n.pointShadowMap[f]=N,n.pointShadowMatrix[f]=P.shadow.matrix,y++}n.point[f]=D,f++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(z),D.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[S]=D,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==f||E.spotLength!==_||E.rectAreaLength!==b||E.hemiLength!==S||E.numSunShadows!==m||E.numDirectionalShadows!==M||E.numPointShadows!==y||E.numSpotShadows!==x||E.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=f,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,E.sunLength=d,E.directionalLength=g,E.pointLength=f,E.spotLength=_,E.rectAreaLength=b,E.hemiLength=S,E.numSunShadows=m,E.numDirectionalShadows=M,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=w,n.version=O_++)}function l(h,c){let p=0,u=0,d=0,m=0,v=0,g=0,f=c.matrixWorldInverse;for(let _=0,b=h.length;_<b;_++){let S=h[_];if(S.isSunLight){let M=n.sun[p];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(f),p++}else if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),u++}else if(S.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),m++}else if(S.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(f),d++}else if(S.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function nf(i){let e=new k_(i),t=[],n=[],s=[];function r(p){c.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function h(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function z_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(i),e.set(s,[o])):r>=a.length?(o=new nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,H_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],W_=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],sf=new pt,Ur=new Y,sc=new Y;function X_(i,e,t){let n=new Gn,s=new Ee,r=new Ee,a=new ut,o=new so,l=new ro,h={},c=t.maxTextureSize,p={[bn]:Zt,[Zt]:bn,[Jt]:Jt},u=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:G_,fragmentShader:V_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Gt;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new wt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let f=this.type;this.render=function(y,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Ku&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Qi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=f!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=y.length;U<z;U++){let H=y[U],N=H.shadow;if(N===void 0){He("WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let D=N.getFrameExtents();s.multiply(D),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/D.x),s.x=r.x*D.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/D.y),s.y=r.y*D.y,N.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=F,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===As){if(H.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new St(s.x,s.y,{format:wn,type:Rt,minFilter:Et,magFilter:Et,generateMipmaps:!1}),N.map.texture.name=H.name+".shadowMap",N.map.depthTexture=new ji(s.x,s.y,Vt),N.map.depthTexture.name=H.name+".shadowMapDepth",N.map.depthTexture.format=Oi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_t,N.map.depthTexture.magFilter=_t}else H.isPointLight?(N.map=new Br(s.x),N.map.depthTexture=new dr(s.x,Ci)):(N.map=new St(s.x,s.y),N.map.depthTexture=new ji(s.x,s.y,Ci)),N.map.depthTexture.name=H.name+".shadowMap",N.map.depthTexture.format=Oi,this.type===_r?(N.map.depthTexture.compareFunction=F?Xh:Wh,N.map.depthTexture.minFilter=Et,N.map.depthTexture.magFilter=Et):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_t,N.map.depthTexture.magFilter=_t);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let B=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();H.isPointLight!==!0&&N.updateMatrices(H,w);let re=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let j=0;j<B;j++){let ae=N.getCamera(j);if(H.isPointLight){let X=N.camera,W=N.matrix,V=H.distance||X.far;V!==X.far&&(X.far=V,X.updateProjectionMatrix()),Ur.setFromMatrixPosition(H.matrixWorld),X.position.copy(Ur),sc.copy(X.position),sc.add(H_[j]),X.up.copy(W_[j]),X.lookAt(sc),X.updateMatrixWorld(),W.makeTranslation(-Ur.x,-Ur.y,-Ur.z),sf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(sf,X.coordinateSystem,X.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,j),i.clear();else{j===0&&(i.setRenderTarget(N.map),i.clear());let X=N.getViewport(j);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}n=N.getFrustum(j),S(x,w,ae,H,re,this.type)}N.isPointLightShadow!==!0&&this.type===As&&_(N,w),N.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(T,E,I)};function _(y,x){let w=e.update(v);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new St(s.x,s.y,{format:wn,type:Rt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function b(y,x,w,T){let E=null,I=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=E.uuid,P=x.uuid,U=h[L];U===void 0&&(U={},h[L]=U);let z=U[P];z===void 0&&(z=E.clone(),U[P]=z,x.addEventListener("dispose",M)),E=z}if(E.visible=x.visible,E.wireframe=x.wireframe,T===As?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:p[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=w}return E}function S(y,x,w,T,E,I){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===As)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let U=e.update(y),z=y.material;if(Array.isArray(z)){let H=U.groups;for(let N=0,D=H.length;N<D;N++){let F=H[N],B=z[F.materialIndex];if(B&&B.visible){let re=b(y,B,T,I);y.onBeforeShadow(i,y,x,w,U,re,F),i.renderBufferDirect(w,null,U,re,y,F),y.onAfterShadow(i,y,x,w,U,re,F)}}}else if(z.visible){let H=b(y,z,T,I);y.onBeforeShadow(i,y,x,w,U,H,null),i.renderBufferDirect(w,null,U,H,y,null),y.onAfterShadow(i,y,x,w,U,H,null)}}let P=y.children;for(let U=0,z=P.length;U<z;U++)S(P[U],x,w,T,E,I)}function M(y){y.target.removeEventListener("dispose",M);for(let w in h){let T=h[w],E=y.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function q_(i,e){function t(){let O=!1,ee=new ut,he=null,de=new ut(0,0,0,0);return{setMask:function(_e){he!==_e&&!O&&(i.colorMask(_e,_e,_e,_e),he=_e)},setLocked:function(_e){O=_e},setClear:function(_e,be,Ge,ce,Ye){Ye===!0&&(_e*=ce,be*=ce,Ge*=ce),ee.set(_e,be,Ge,ce),de.equals(ee)===!1&&(i.clearColor(_e,be,Ge,ce),de.copy(ee))},reset:function(){O=!1,he=null,de.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,he=null,de=null,_e=null;return{setReversed:function(be){if(ee!==be){let Ge=e.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ee=be;let ce=_e;_e=null,this.setClear(ce)}},getReversed:function(){return ee},setTest:function(be){be?K(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(be){he!==be&&!O&&(i.depthMask(be),he=be)},setFunc:function(be){if(ee&&(be=Id[be]),de!==be){switch(be){case Ha:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=be}},setLocked:function(be){O=be},setClear:function(be){_e!==be&&(_e=be,ee&&(be=1-be),i.clearDepth(be))},reset:function(){O=!1,he=null,de=null,_e=null,ee=!1}}}function s(){let O=!1,ee=null,he=null,de=null,_e=null,be=null,Ge=null,ce=null,Ye=null;return{setTest:function(De){O||(De?K(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(De){ee!==De&&!O&&(i.stencilMask(De),ee=De)},setFunc:function(De,Se,Je){(he!==De||de!==Se||_e!==Je)&&(i.stencilFunc(De,Se,Je),he=De,de=Se,_e=Je)},setOp:function(De,Se,Je){(be!==De||Ge!==Se||ce!==Je)&&(i.stencilOp(De,Se,Je),be=De,Ge=Se,ce=Je)},setLocked:function(De){O=De},setClear:function(De){Ye!==De&&(i.clearStencil(De),Ye=De)},reset:function(){O=!1,ee=null,he=null,de=null,_e=null,be=null,Ge=null,ce=null,Ye=null}}}let r=new t,a=new n,o=new s,l={},h=new WeakMap,c={},p={},u={},d=new WeakMap,m=[],v=null,g=!1,f=null,_=null,b=null,S=null,M=null,y=null,x=null,w=new Ie(0,0,0),T=0,E=!1,I=null,L=null,P=null,U=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,D=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=D>=2);let B=null,re={},j=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),X=new ut().fromArray(j),W=new ut().fromArray(ae);function V(O,ee,he,de){let _e=new Uint8Array(4),be=i.createTexture();i.bindTexture(O,be),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<he;Ge++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ee+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return be}let Q={};Q[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(ms),Le(!1),vt(Rh),K(i.CULL_FACE),it(Qi);function K(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function le(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function ge(O,ee){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ee&&u[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),u[i.DRAW_FRAMEBUFFER]=ee,u[i.READ_FRAMEBUFFER]=ee,!0):u[O]===ee?!1:(i.bindFramebuffer(O,ee),u[O]=ee,!0)}function se(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function Me(O,ee){let he=m,de=!1;if(O){he=d.get(ee),he===void 0&&(he=[],d.set(ee,he));let _e=O.textures;if(he.length!==_e.length||he[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ge=_e.length;be<Ge;be++)he[be]=i.COLOR_ATTACHMENT0+be;he.length=_e.length,de=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,de=!0);de&&i.drawBuffers(he)}function ye(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let Ae={[Vn]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};Ae[td]=i.MIN,Ae[id]=i.MAX;let ke={[nd]:i.ZERO,[sd]:i.ONE,[rd]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[Nh]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[dd]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function it(O,ee,he,de,_e,be,Ge,ce,Ye,De){if(O===Qi){g===!0&&(le(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),O!==ju){if(O!==f||De!==E){if((_!==Vn||M!==Vn)&&(i.blendEquation(i.FUNC_ADD),_=Vn,M=Vn),De)switch(O){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",O);break}else switch(O){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",O);break}b=null,S=null,y=null,x=null,w.set(0,0,0),T=0,f=O,E=De}return}_e=_e||ee,be=be||he,Ge=Ge||de,(ee!==_||_e!==M)&&(i.blendEquationSeparate(Ae[ee],Ae[_e]),_=ee,M=_e),(he!==b||de!==S||be!==y||Ge!==x)&&(i.blendFuncSeparate(ke[he],ke[de],ke[be],ke[Ge]),b=he,S=de,y=be,x=Ge),(ce.equals(w)===!1||Ye!==T)&&(i.blendColor(ce.r,ce.g,ce.b,Ye),w.copy(ce),T=Ye),f=O,E=!1}function ht(O,ee){O.side===Jt?le(i.CULL_FACE):K(i.CULL_FACE);let he=O.side===Zt;ee&&(he=!he),Le(he),O.blending===hi&&O.transparent===!1?it(Qi):it(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let de=O.stencilWrite;o.setTest(de),de&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ze(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){I!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),I=O)}function vt(O){O!==Zu?(K(i.CULL_FACE),O!==L&&(O===Rh?i.cullFace(i.BACK):O===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),L=O}function We(O){O!==P&&(N&&i.lineWidth(O),P=O)}function Ze(O,ee,he){O?(K(i.POLYGON_OFFSET_FILL),(U!==ee||z!==he)&&(U=ee,z=he,a.getReversed()&&(ee=-ee,he=-he),i.polygonOffset(ee,he))):le(i.POLYGON_OFFSET_FILL)}function yt(O){O?K(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function dt(O){O===void 0&&(O=i.TEXTURE0+H-1),B!==O&&(i.activeTexture(O),B=O)}function k(O,ee,he){he===void 0&&(B===null?he=i.TEXTURE0+H-1:he=B);let de=re[he];de===void 0&&(de={type:void 0,texture:void 0},re[he]=de),(de.type!==O||de.texture!==ee)&&(B!==he&&(i.activeTexture(he),B=he),i.bindTexture(O,ee||Q[O]),de.type=O,de.texture=ee)}function st(){let O=re[B];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Be(){try{i.compressedTexImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function ue(){try{i.texSubImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function je(){try{i.texSubImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function R(){try{i.texStorage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function oe(){try{i.texImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function te(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function fe(O,ee){p[O]!==ee&&(i.pixelStorei(O,ee),p[O]=ee)}function pe(O){X.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function ie(O){W.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),W.copy(O))}function ne(O,ee){let he=h.get(ee);he===void 0&&(he=new WeakMap,h.set(ee,he));let de=he.get(O);de===void 0&&(de=i.getUniformBlockIndex(ee,O.name),i.uniformBlockBinding(ee,de,de),he.set(O,de))}function me(O,ee,he){let _e=h.get(ee).get(O);l[_e]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,he),l[_e]=he)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},p={},B=null,re={},u={},l={},d=new WeakMap,m=[],v=null,g=!1,f=null,_=null,b=null,S=null,M=null,y=null,x=null,w=new Ie(0,0,0),T=0,E=!1,I=null,L=null,P=null,U=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:le,bindFramebuffer:ge,getBoundFramebuffer:se,drawBuffers:Me,useProgram:ye,setBlending:it,setMaterial:ht,setFlipSided:Le,setCullFace:vt,setLineWidth:We,setPolygonOffset:Ze,setScissorTest:yt,activeTexture:dt,bindTexture:k,unbindTexture:st,compressedTexImage2D:Be,compressedTexImage3D:ze,texImage2D:q,texImage3D:oe,pixelStorei:fe,getParameter:te,updateUBOMapping:ne,uniformBlockBinding:me,texStorage2D:R,texStorage3D:A,texSubImage2D:ue,texSubImage3D:je,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Oe,scissor:pe,viewport:ie,reset:Ce}}function Y_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ee,c=new WeakMap,p=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,A){return g?new OffscreenCanvas(R,A):sr("canvas")}function _(R,A,q){let oe=1,te=Oe(R);if((te.width>q||te.height>q)&&(oe=q/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let fe=Math.floor(oe*te.width),pe=Math.floor(oe*te.height);u===void 0&&(u=f(fe,pe));let ie=A?f(fe,pe):u;return ie.width=fe,ie.height=pe,ie.getContext("2d").drawImage(R,0,0,fe,pe),He("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+pe+")."),ie}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function b(R){return R.type===Vt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,A,q,oe,te,fe=!1){if(R!==null){if(i[R]!==void 0)return i[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;oe&&(pe=e.get("EXT_texture_norm16"),pe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===i.RED&&(q===i.FLOAT&&(ie=i.R32F),q===i.HALF_FLOAT&&(ie=i.R16F),q===i.UNSIGNED_BYTE&&(ie=i.R8),q===i.UNSIGNED_SHORT&&pe&&(ie=pe.R16_EXT),q===i.SHORT&&pe&&(ie=pe.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.R8UI),q===i.UNSIGNED_SHORT&&(ie=i.R16UI),q===i.UNSIGNED_INT&&(ie=i.R32UI),q===i.BYTE&&(ie=i.R8I),q===i.SHORT&&(ie=i.R16I),q===i.INT&&(ie=i.R32I)),A===i.RG&&(q===i.FLOAT&&(ie=i.RG32F),q===i.HALF_FLOAT&&(ie=i.RG16F),q===i.UNSIGNED_BYTE&&(ie=i.RG8),q===i.UNSIGNED_SHORT&&pe&&(ie=pe.RG16_EXT),q===i.SHORT&&pe&&(ie=pe.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),q===i.UNSIGNED_INT&&(ie=i.RG32UI),q===i.BYTE&&(ie=i.RG8I),q===i.SHORT&&(ie=i.RG16I),q===i.INT&&(ie=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),q===i.UNSIGNED_INT&&(ie=i.RGB32UI),q===i.BYTE&&(ie=i.RGB8I),q===i.SHORT&&(ie=i.RGB16I),q===i.INT&&(ie=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),q===i.BYTE&&(ie=i.RGBA8I),q===i.SHORT&&(ie=i.RGBA16I),q===i.INT&&(ie=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&pe&&(ie=pe.RGB16_EXT),q===i.SHORT&&pe&&(ie=pe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),A===i.RGBA){let ne=fe?ir:tt.getTransfer(te);q===i.FLOAT&&(ie=i.RGBA32F),q===i.HALF_FLOAT&&(ie=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ie=ne===at?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&pe&&(ie=pe.RGBA16_EXT),q===i.SHORT&&pe&&(ie=pe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(R,A){let q;return R?A===null||A===Ci||A===Wn?q=i.DEPTH24_STENCIL8:A===Vt?q=i.DEPTH32F_STENCIL8:A===Es&&(q=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ci||A===Wn?q=i.DEPTH_COMPONENT24:A===Vt?q=i.DEPTH_COMPONENT32F:A===Es&&(q=i.DEPTH_COMPONENT16),q}function w(R,A){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==_t&&R.minFilter!==Et?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function T(R){let A=new WeakRef(R);n.get(R).__ref=A,m.add(A),v.register(R,A,A)}function E(R){let A=n.get(R).__ref;A!==void 0&&(m.delete(A),v.unregister(A))}function I(R){P(R.target)}function L(R){U(R.target)}function P(R){R.removeEventListener("dispose",I),E(R),H(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&p.delete(R)}function U(R){R.removeEventListener("dispose",L),E(R),D(R)}function z(){for(let R of m){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):P(A))}m.clear(),p.clear()}function H(R){let A=n.get(R);if(A.__webglInit===void 0)return;let q=R.source,oe=d.get(q);if(oe){let te=oe[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&N(R),Object.keys(oe).length===0&&d.delete(q)}n.remove(R)}function N(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let q=R.source,oe=d.get(q);delete oe[A.__cacheKey],a.memory.textures--}function D(R){let A=n.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&P(q),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let fe=0;fe<A.__webglFramebuffer[te].length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[te][fe]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let oe=R.textures;for(let te=0,fe=oe.length;te<fe;te++){let pe=n.get(oe[te]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(oe[te])}n.remove(R)}let F=0;function B(){F=0}function re(){return F}function j(R){F=R}function ae(){let R=F;return R>=s.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,R}function X(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function W(R,A){let q=n.get(R);if(R.isVideoTexture&&je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let oe=R.image;if(oe===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,R,A);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function V(R,A){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){it(q,R,A);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function Q(R,A){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){it(q,R,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function K(R,A){let q=n.get(R);if(R.version>0&&q.__version!==R.version){ht(q,R,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let le={[Ja]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},ge={[_t]:i.NEAREST,[vo]:i.NEAREST_MIPMAP_NEAREST,[Uh]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[vd]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},se={[bd]:i.NEVER,[qh]:i.ALWAYS,[Sd]:i.LESS,[Wh]:i.LEQUAL,[wd]:i.EQUAL,[Xh]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function Me(R,A){let q=A.magFilter,oe=A.minFilter;if(A.type===Vt&&A.format!==Oi&&A.format!==zi&&e.has("OES_texture_float_linear")===!1&&((q!==_t||oe!==_t&&oe!==vo)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=_t,oe=oe!==_t&&oe!==Et&&A.mipmaps.length>0?vo:_t),i.texParameteri(R,i.TEXTURE_WRAP_S,le[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,le[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,le[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[oe]),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,se[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_t||A.minFilter!==Uh&&A.minFilter!==Hn||A.type===Vt&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ye(R,A){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",I),T(A));let oe=A.source,te=d.get(oe);te===void 0&&(te={},d.set(oe,te));let fe=X(A);if(fe!==R.__cacheKey){te[fe]===void 0&&(te[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),te[fe].usedTimes++;let pe=te[R.__cacheKey];pe!==void 0&&(te[R.__cacheKey].usedTimes--,pe.usedTimes===0&&N(A)),R.__cacheKey=fe,R.__webglTexture=te[fe].texture}return q}function Ae(R,A,q){return Math.floor(Math.floor(R/q)/A)}function ke(R,A,q,oe){let fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,oe,A.data);else{fe.sort((Ce,O)=>Ce.start-O.start);let pe=0;for(let Ce=1;Ce<fe.length;Ce++){let O=fe[pe],ee=fe[Ce],he=O.start+O.count,de=Ae(ee.start,A.width,4),_e=Ae(O.start,A.width,4);ee.start<=he+1&&de===_e&&Ae(ee.start+ee.count-1,A.width,4)===de?O.count=Math.max(O.count,ee.start+ee.count-O.start):(++pe,fe[pe]=ee)}fe.length=pe+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ce=0,O=fe.length;Ce<O;Ce++){let ee=fe[Ce],he=Math.floor(ee.start/4),de=Math.ceil(ee.count/4),_e=he%A.width,be=Math.floor(he/A.width),Ge=de,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,_e,be,Ge,ce,q,oe,A.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function it(R,A,q){let oe=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(oe=i.TEXTURE_3D);let te=ye(R,A),fe=A.source;t.bindTexture(oe,R.__webglTexture,i.TEXTURE0+q);let pe=n.get(fe);if(fe.version!==pe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ce=tt.getPrimaries(tt.workingColorSpace),Ye=A.colorSpace===vi?null:tt.getPrimaries(A.colorSpace),De=A.colorSpace===vi||ce===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ne=_(A.image,!1,s.maxTextureSize);ne=Fe(A,ne);let me=r.convert(A.format,A.colorSpace),Ce=r.convert(A.type),O=y(A.internalFormat,me,Ce,A.normalized,A.colorSpace,A.isVideoTexture);Me(oe,A);let ee,he=A.mipmaps,de=A.isVideoTexture!==!0,_e=pe.__version===void 0||te===!0,be=fe.dataReady,Ge=w(A,ne);if(A.isDepthTexture)O=x(A.format===zi,A.type),_e&&(de?t.texStorage2D(i.TEXTURE_2D,1,O,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,O,ne.width,ne.height,0,me,Ce,null));else if(A.isDataTexture)if(he.length>0){de&&_e&&t.texStorage2D(i.TEXTURE_2D,Ge,O,he[0].width,he[0].height);for(let ce=0,Ye=he.length;ce<Ye;ce++)ee=he[ce],de?be&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,Ce,ee.data):t.texImage2D(i.TEXTURE_2D,ce,O,ee.width,ee.height,0,me,Ce,ee.data);A.generateMipmaps=!1}else de?(_e&&t.texStorage2D(i.TEXTURE_2D,Ge,O,ne.width,ne.height),be&&ke(A,ne,me,Ce)):t.texImage2D(i.TEXTURE_2D,0,O,ne.width,ne.height,0,me,Ce,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){de&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,O,he[0].width,he[0].height,ne.depth);for(let ce=0,Ye=he.length;ce<Ye;ce++)if(ee=he[ce],A.format!==ei)if(me!==null)if(de){if(be)if(A.layerUpdates.size>0){let De=ic(ee.width,ee.height,A.format,A.type);for(let Se of A.layerUpdates){let Je=ee.data.subarray(Se*De/ee.data.BYTES_PER_ELEMENT,(Se+1)*De/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Se,ee.width,ee.height,1,me,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,O,ee.width,ee.height,ne.depth,0,ee.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,me,Ce,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,O,ee.width,ee.height,ne.depth,0,me,Ce,ee.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{de&&_e&&t.texStorage2D(i.TEXTURE_2D,Ge,O,he[0].width,he[0].height);for(let ce=0,Ye=he.length;ce<Ye;ce++)ee=he[ce],A.format!==ei?me!==null?de?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,O,ee.width,ee.height,0,ee.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?be&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,Ce,ee.data):t.texImage2D(i.TEXTURE_2D,ce,O,ee.width,ee.height,0,me,Ce,ee.data)}else if(A.isDataArrayTexture)if(de){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,O,ne.width,ne.height,ne.depth),be)if(A.layerUpdates.size>0){let ce=ic(ne.width,ne.height,A.format,A.type);for(let Ye of A.layerUpdates){let De=ne.data.subarray(Ye*ce/ne.data.BYTES_PER_ELEMENT,(Ye+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,ne.width,ne.height,1,me,Ce,De)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Ce,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ne.width,ne.height,ne.depth,0,me,Ce,ne.data);else if(A.isData3DTexture)de?(_e&&t.texStorage3D(i.TEXTURE_3D,Ge,O,ne.width,ne.height,ne.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Ce,ne.data)):t.texImage3D(i.TEXTURE_3D,0,O,ne.width,ne.height,ne.depth,0,me,Ce,ne.data);else if(A.isFramebufferTexture){if(_e)if(de)t.texStorage2D(i.TEXTURE_2D,Ge,O,ne.width,ne.height);else{let ce=ne.width,Ye=ne.height;for(let De=0;De<Ge;De++)t.texImage2D(i.TEXTURE_2D,De,O,ce,Ye,0,me,Ce,null),ce>>=1,Ye>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ce){ce.appendChild(ne),p.add(A),ce.onpaint=Je=>{let Tt=Je.changedElements;for(let yi of p)Tt.includes(yi.image)&&(yi.needsUpdate=!0)},ce.requestPaint();return}let Ye;try{Ye=ce.getElementImageDefaultSize(ne)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ce.requestPaint();return}let De=Math.ceil(Ye.width),Se=Math.ceil(Ye.height);if(De===0||Se===0)return;(_e||R.__width!==De||R.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=De,R.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:De,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(de&&_e){let ce=Oe(he[0]);t.texStorage2D(i.TEXTURE_2D,Ge,O,ce.width,ce.height)}for(let ce=0,Ye=he.length;ce<Ye;ce++)ee=he[ce],de?be&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,me,Ce,ee):t.texImage2D(i.TEXTURE_2D,ce,O,me,Ce,ee);A.generateMipmaps=!1}else if(de){if(_e){let ce=Oe(ne);t.texStorage2D(i.TEXTURE_2D,Ge,O,ce.width,ce.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ce,ne)}else t.texImage2D(i.TEXTURE_2D,0,O,me,Ce,ne);b(A)&&A.mipmapsAutoUpdate===!0&&S(oe),pe.__version=fe.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ht(R,A,q){if(A.image.length!==6)return;let oe=ye(R,A),te=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let fe=n.get(te);if(te.version!==fe.__version||oe===!0){t.activeTexture(i.TEXTURE0+q);let pe=tt.getPrimaries(tt.workingColorSpace),ie=A.colorSpace===vi?null:tt.getPrimaries(A.colorSpace),ne=A.colorSpace===vi||pe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,Ce=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Se=0;Se<6;Se++)!me&&!Ce?O[Se]=_(A.image[Se],!0,s.maxCubemapSize):O[Se]=Ce?A.image[Se].image:A.image[Se],O[Se]=Fe(A,O[Se]);let ee=O[0],he=r.convert(A.format,A.colorSpace),de=r.convert(A.type),_e=y(A.internalFormat,he,de,A.normalized,A.colorSpace),be=A.isVideoTexture!==!0,Ge=fe.__version===void 0||oe===!0,ce=te.dataReady,Ye=w(A,ee);Me(i.TEXTURE_CUBE_MAP,A);let De;if(A.isDepthTexture){if(_e=x(A.format===zi,A.type),Ge)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,ee.width,ee.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ee.width,ee.height,0,he,de,null)}else if(me){be&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,ee.width,ee.height);for(let Se=0;Se<6;Se++){De=O[Se].mipmaps;for(let Je=0;Je<De.length;Je++){let Tt=De[Je];A.format!==ei?he!==null?be?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,0,0,Tt.width,Tt.height,he,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,_e,Tt.width,Tt.height,0,Tt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,0,0,Tt.width,Tt.height,he,de,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,_e,Tt.width,Tt.height,0,he,de,Tt.data)}}}else{if(De=A.mipmaps,be&&Ge){De.length>0&&Ye++;let Se=Oe(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ce){be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,O[Se].width,O[Se].height,he,de,O[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,O[Se].width,O[Se].height,0,he,de,O[Se].data);for(let Je=0;Je<De.length;Je++){let yi=De[Je].image[Se].image;be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,0,0,yi.width,yi.height,he,de,yi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,_e,yi.width,yi.height,0,he,de,yi.data)}}else{be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,he,de,O[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,he,de,O[Se]);for(let Je=0;Je<De.length;Je++){let Tt=De[Je];be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,0,0,he,de,Tt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,_e,he,de,Tt.image[Se])}}}b(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),fe.__version=te.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Le(R,A,q,oe,te,fe){let pe=r.convert(q.format,q.colorSpace),ie=r.convert(q.type),ne=y(q.internalFormat,pe,ie,q.normalized,q.colorSpace),me=n.get(A),Ce=n.get(q);if(Ce.__renderTarget=A,!me.__hasExternalTextures){let O=Math.max(1,A.width>>fe),ee=Math.max(1,A.height>>fe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,ne,O,ee,A.depth,0,pe,ie,null):t.texImage2D(te,fe,ne,O,ee,0,pe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ue(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,Ce.__webglTexture,0,ze(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,Ce.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(R,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer){let oe=A.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,fe=x(A.stencilBuffer,te),pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(A),fe,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(A),fe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,fe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,R)}else{let oe=A.textures;for(let te=0;te<oe.length;te++){let fe=oe[te],pe=r.convert(fe.format,fe.colorSpace),ie=r.convert(fe.type),ne=y(fe.internalFormat,pe,ie,fe.normalized,fe.colorSpace);ue(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(A),ne,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(A),ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(R,A,q){let oe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(A.depthTexture);te.__renderTarget=A;let fe=oe?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||fe.width!==A.width||fe.height!==A.height)&&(fe.width=A.width,fe.height=A.height,A.depthTexture.needsUpdate=!0),oe?K(A.depthTexture,0):W(A.depthTexture,0);let pe=te.__webglTexture,ie=ze(A),ne=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,me=A.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)ue(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,pe,0);else if(A.depthTexture.format===zi)ue(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){let A=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),oe){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=oe}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)We(A.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?We(A.__webglFramebuffer[0],R,0):We(A.__webglFramebuffer,R,0);else if(q){A.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[oe]),A.__webglDepthbuffer[oe]===void 0)A.__webglDepthbuffer[oe]=i.createRenderbuffer(),vt(A.__webglDepthbuffer[oe],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),vt(A.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(R,A,q){let oe=n.get(R);A!==void 0&&Le(oe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ze(R)}function dt(R){let A=R.texture,q=n.get(R),oe=n.get(A);R.addEventListener("dispose",L),T(R);let te=R.textures,fe=R.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=A.version,a.memory.textures++),fe){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let ne=0;ne<A.mipmaps.length;ne++)q.__webglFramebuffer[ie][ne]=i.createFramebuffer()}else q.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)q.__webglFramebuffer[ie]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(pe)for(let ie=0,ne=te.length;ie<ne;ie++){let me=n.get(te[ie]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ue(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<te.length;ie++){let ne=te[ie];q.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let me=r.convert(ne.format,ne.colorSpace),Ce=r.convert(ne.type),O=y(ne.internalFormat,me,Ce,ne.normalized,ne.colorSpace,R.isXRRenderTarget===!0),ee=ze(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,O,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Me(i.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)Le(q.__webglFramebuffer[ie][ne],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ne);else Le(q.__webglFramebuffer[ie],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);b(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let ie=0,ne=te.length;ie<ne;ie++){let me=te[ie],Ce=n.get(me),O=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ce.__webglTexture),Me(O,me),Le(q.__webglFramebuffer,R,me,i.COLOR_ATTACHMENT0+ie,O,0),b(me)&&S(O)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,oe.__webglTexture),Me(ie,A),A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)Le(q.__webglFramebuffer[ne],R,A,i.COLOR_ATTACHMENT0,ie,ne);else Le(q.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,ie,0);b(A)?S(ie):A.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ze(R)}function k(R){let A=R.textures;for(let q=0,oe=A.length;q<oe;q++){let te=A[q];if(b(te)&&te.mipmapsAutoUpdate===!0){let fe=M(R),pe=n.get(te).__webglTexture;t.bindTexture(fe,pe),S(fe),t.unbindTexture()}}}let st=[];function Be(R){if(R.samples>0){if(ue(R)===!1){let A=R.textures,q=R.width,oe=R.height,te=i.COLOR_BUFFER_BIT,fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(R),ie=A.length>1;if(ie)for(let me=0;me<A.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<A.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Ce=n.get(A[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,q,oe,0,0,q,oe,te,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&st.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let me=0;me<A.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Ce=n.get(A[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let A=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ze(R){return Math.min(s.maxSamples,R.samples)}function ue(R){let A=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function je(R){let A=a.render.frame;c.get(R)!==A&&(c.set(R,A),R.update())}function Fe(R,A){let q=R.colorSpace,oe=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==tr&&q!==vi&&(tt.getTransfer(q)===at?(oe!==ei||te!==ci)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",q)),A}function Oe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=ae,this.resetTextureUnits=B,this.getTextureUnits=re,this.setTextureUnits=j,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=yt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ue,this.dispose=z}function $_(i,e){function t(n,s=vi){let r,a=tt.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Vt)return i.FLOAT;if(n===Rt)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===ei)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===So)return i.RED_INTEGER;if(n===wn)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===Rr||n===Pr||n===Ir||n===Lr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Eo||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Io||n===Lo||n===No||n===Do||n===Nr||n===Fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Io)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Ko||n===jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===el||n===Dr||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wn?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:Z_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends Ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,p=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new dc,f={},_=t.getContextAttributes(),b=null,S=null,M=[],y=[],x=new Ee,w=null,T=null,E=new qt;E.viewport=new ut;let I=new qt;I.viewport=new ut;let L=[E,I],P=new xo,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let W=M[X];return W===void 0&&(W=new _s,M[X]=W),W.getTargetRaySpace()},this.getControllerGrip=function(X){let W=M[X];return W===void 0&&(W=new _s,M[X]=W),W.getGripSpace()},this.getHand=function(X){let W=M[X];return W===void 0&&(W=new _s,M[X]=W),W.getHandSpace()};function H(X){let W=y.indexOf(X.inputSource);if(W===-1)return;let V=M[W];V!==void 0&&(V.update(X.inputSource,X.frame,h||a),V.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",D);for(let X=0;X<M.length;X++){let W=y[X];W!==null&&(y[X]=null,M[X].disconnect(W))}U=null,z=null,g.reset();for(let X in f)delete f[X];if(e.setRenderTarget(b),d=null,u=null,p=null,s=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",N),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,Q=null,K=null;_.depth&&(K=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=_.stencil?zi:Oi,Q=_.stencil?Wn:Ci);let le={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new St(u.textureWidth,u.textureHeight,{format:ei,type:ci,depthTexture:new ji(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let V={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new St(d.framebufferWidth,d.framebufferHeight,{format:ei,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(X){for(let W=0;W<X.removed.length;W++){let V=X.removed[W],Q=y.indexOf(V);Q>=0&&(y[Q]=null,M[Q].disconnect(V))}for(let W=0;W<X.added.length;W++){let V=X.added[W],Q=y.indexOf(V);if(Q===-1){for(let le=0;le<M.length;le++)if(le>=y.length){y.push(V),Q=le;break}else if(y[le]===null){y[le]=V,Q=le;break}if(Q===-1)break}let K=M[Q];K&&K.connect(V)}}function F(X,W){W===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(W.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let W=X.near,V=X.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(V=g.depthFar)),P.near=I.near=E.near=W,P.far=I.far=E.far=V,(U!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=X.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Q=X.parent,K=P.cameras;F(P,Q);for(let le=0;le<K.length;le++)F(K[le],Q);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),B(X,P,Q)};function B(X,W,V){V===null?X.matrix.copy(W.matrixWorld):(X.matrix.copy(V.matrixWorld),X.matrix.invert(),X.matrix.multiply(W.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=xs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(X){return f[X]};let re=null;function j(X,W){if(c=W.getViewerPose(h||a),m=W,c!==null){let V=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Q=!1;V.length!==P.cameras.length&&(P.cameras.length=0,Q=!0);for(let se=0;se<V.length;se++){let Me=V[se],ye=null;if(d!==null)ye=d.getViewport(Me);else{let ke=p.getViewSubImage(u,Me);ye=ke.viewport,se===0&&(e.setRenderTargetTextures(S,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(S))}let Ae=L[se];Ae===void 0&&(Ae=new qt,Ae.layers.enable(se),Ae.viewport=new ut,L[se]=Ae),Ae.matrix.fromArray(Me.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Me.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(ye.x,ye.y,ye.width,ye.height),se===0&&(P.matrix.copy(Ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Q===!0&&P.cameras.push(Ae)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let se=p.getDepthInformation(V[0]);se&&se.isValid&&se.texture&&g.init(se,s.renderState)}if(K&&K.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let se=0;se<V.length;se++){let Me=V[se].camera;if(Me){let ye=f[Me];ye||(ye=new fr,f[Me]=ye);let Ae=p.getCameraImage(Me);ye.sourceTexture=Ae}}}}for(let V=0;V<M.length;V++){let Q=y[V],K=M[V];Q!==null&&K!==void 0&&K.update(Q,W,h||a)}re&&re(X,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),m=null}let ae=new rf;ae.setAnimationLoop(j),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}},K_=new pt,mf=new qe;mf.set(-1,0,0,0,1,0,0,0,1);function j_(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Qh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,_,b,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),p(g,f)):f.isMeshPhongMaterial?(r(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&d(g,f,S)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,_,b):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Zt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Zt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=e.get(f),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mf),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=b*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let _=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,e,t,n){let s={},r={};function a(_,b){let S=b.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,b){let S=s[_.id];S===void 0&&(m(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let M=b.program;n.updateUBOMapping(_,M);let y=e.render.frame;r[_.id]!==y&&(h(_),r[_.id]=y)}function l(_){let b=i.createBuffer(),S=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function h(_){let b=s[_.id],S=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,x=S.length;y<x;y++){let w=S[y];if(Array.isArray(w))for(let T=0,E=w.length;T<E;T++)c(w[T],y,T,M);else c(w,y,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,b,S,M){if(u(_,b,S,M)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let T=0;T<x.length;T++){let E=x[T],I=v(E,!0);p(E,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function p(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function u(_,b,S,M){let y=_.value,x=b+"_"+S;if(Array.isArray(y)){M[x]===void 0&&(M[x]=[]);let w=M[x],T=!1;for(let E=0;E<y.length;E++)d(y[E],w,E)===!0&&(T=!0);return T}return d(y,M,x)}function d(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let M=b[S];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function m(_){let b=_.uniforms,S=0,M=16;for(let x=0,w=b.length;x<w;x++){let T=Array.isArray(b[x])?b[x]:[b[x]];for(let E=0,I=T.length;E<I;E++){let L=T[E],P=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(b[x])||Array.isArray(L.value),z=S;for(let N=0,D=P.length;N<D;N++){let F=P[N],B=v(F,U),re=S%M,j=re%B.boundary,ae=re+j;S+=j,ae!==0&&M-ae<B.storage&&(S+=M-ae),N===0&&(z=S),S+=B.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((S-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let y=S%M;return y>0&&(S+=M-y),_.__size=S,_.__cache={},this}function v(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function ty(){return Gi===null&&(Gi=new mn(ey,16,16,wn,Rt),Gi.name="DFG_LUT",Gi.minFilter=Et,Gi.magFilter=Et,Gi.wrapS=Di,Gi.wrapT=Di,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var ol=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ci}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,g=new Set([To,wo,So]),f=new Set([ci,Ci,Es,Wn,yo,Mo]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,x=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,L=null,P=null,U=null,z=null;this._outputColorSpace=Ft;let H=0,N=0,D=null,F=-1,B=null,re=new ut,j=new ut,ae=null,X=new Ie(0),W=0,V=t.width,Q=t.height,K=1,le=null,ge=null,se=new ut(0,0,V,Q),Me=new ut(0,0,V,Q),ye=!1,Ae=new Gn,ke=new io,it=!1,ht=!1,Le=new pt,vt=new Y,We=new ut,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function dt(){return D===null?K:1}let k=n;function st(C,G){return t.getContext(C,G)}let Be,ze,ue,je,Fe,Oe,R,A,q,oe,te,fe,pe,ie,ne,me,Ce,O,ee,he,de,_e,be;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Se,!1),k===null){let G="webgl2";if(k=st(G,C),k===null)throw st(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(C){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ve("WebGLRenderer: "+C.message),C}function Ge(){Be=new dv(k),Be.init(),de=new $_(k,Be),ze=new tv(k,Be,e,de),ue=new q_(k,Be),ze.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),P=k.createFramebuffer(),U=k.createFramebuffer(),z=k.createFramebuffer(),je=new mv(k),Fe=new L_,Oe=new Y_(k,Be,ue,Fe,ze,de,je),R=new uv(E),A=new pg(k),_e=new Qx(k,A),q=new fv(k,A,je,_e),oe=new xv(k,q,A,_e,je),O=new gv(k,ze,Oe),ne=new iv(Fe),te=new I_(E,R,Be,ze,_e,ne),fe=new j_(E,Fe),pe=new D_,ie=new z_(Be),Ce=new jx(E,R,ue,oe,m,l),me=new X_(E,oe,ze),be=new Q_(k,je,ze,ue),ee=new ev(k,Be,je),he=new pv(k,Be,je),je.programs=te.programs,E.capabilities=ze,E.extensions=Be,E.properties=Fe,E.renderLists=pe,E.shadowMap=me,E.state=ue,E.info=je}v!==ci&&(T=new _v(v,t.width,t.height,o,s,r));let ce=new fc(E,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=Be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C===void 0||C===K||(K=C,this.setSize(V,Q,!1))},this.getSize=function(C){return C.set(V,Q)},this.setSize=function(C,G,J=!0){if(ce.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,Q=G,t.width=Math.floor(C*K),t.height=Math.floor(G*K),J===!0&&(t.style.width=C+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(V*K,Q*K).floor()},this.setDrawingBufferSize=function(C,G,J){V=C,Q=G,K=J,t.width=Math.floor(C*J),t.height=Math.floor(G*J),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(v===ci){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(re)},this.getViewport=function(C){return C.copy(se)},this.setViewport=function(C,G,J,$){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,G,J,$),ue.viewport(re.copy(se).multiplyScalar(dt()).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,G,J,$){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,G,J,$),ue.scissor(j.copy(Me).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(C){ue.setScissorTest(ye=C)},this.setOpaqueSort=function(C){le=C},this.setTransparentSort=function(C){ge=C},this.getClearColor=function(C){return C.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,J=!0){let $=0;if(C){let Z=!1;if(D!==null){let xe=D.texture.format;Z=g.has(xe)}if(Z){let xe=D.texture.type,Re=f.has(xe),ve=Ce.getClearColor(),Te=Ce.getClearAlpha(),Ue=ve.r,Xe=ve.g,nt=ve.b;Re?(_[0]=Ue,_[1]=Xe,_[2]=nt,_[3]=Te,k.clearBufferuiv(k.COLOR,0,_)):(b[0]=Ue,b[1]=Xe,b[2]=nt,b[3]=Te,k.clearBufferiv(k.COLOR,0,b))}else $|=k.COLOR_BUFFER_BIT}G&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),T!==null&&T.dispose(),Ce.dispose(),pe.dispose(),ie.dispose(),Oe.dispose(),Fe.dispose(),R.dispose(),oe.dispose(),q.dispose(),_e.dispose(),be.dispose(),te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",jc),ce.removeEventListener("sessionend",Qc),In.stop()};function Ye(C){C.preventDefault(),Zh("WebGLRenderer: Context Lost."),I=!0}function De(){Zh("WebGLRenderer: Context Restored."),I=!1;let C=je.autoReset,G=me.enabled,J=me.autoUpdate,$=me.needsUpdate,Z=me.type;Ge(),je.autoReset=C,me.enabled=G,me.autoUpdate=J,me.needsUpdate=$,me.type=Z}function Se(C){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Je(C){let G=C.target;G.removeEventListener("dispose",Je),Tt(G)}function Tt(C){yi(C),Fe.remove(C)}function yi(C){let G=Fe.get(C).programs;G!==void 0&&(G.forEach(function(J){te.releaseProgram(J)}),(C.isShaderMaterial||C.isNodeMaterial)&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,J,$,Z,xe){G===null&&(G=Ze);let Re=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ve=em(C,G,J,$,Z);ue.setMaterial($,Re);let Te=J.index,Ue=1;if($.wireframe===!0){if(Te=q.getWireframeAttribute(J),Te===void 0)return;Ue=2}let Xe=J.drawRange,nt=J.attributes.position,Ne=Xe.start*Ue,et=(Xe.start+Xe.count)*Ue;xe!==null&&(Ne=Math.max(Ne,xe.start*Ue),et=Math.min(et,(xe.start+xe.count)*Ue)),Te!==null?(Ne=Math.max(Ne,0),et=Math.min(et,Te.count)):nt!=null&&(Ne=Math.max(Ne,0),et=Math.min(et,nt.count));let Mt=et-Ne;if(Mt<0||Mt===1/0)return;_e.setup(Z,$,ve,J,Te);let ft,ct=ee;if(Te!==null&&(ft=A.get(Te),ct=he,ct.setIndex(ft)),Z.isMesh)$.wireframe===!0?(ue.setLineWidth($.wireframeLinewidth*dt()),ct.setMode(k.LINES)):ct.setMode(k.TRIANGLES);else if(Z.isLine){let Ot=$.linewidth;Ot===void 0&&(Ot=1),ue.setLineWidth(Ot*dt()),Z.isLineSegments?ct.setMode(k.LINES):Z.isLineLoop?ct.setMode(k.LINE_LOOP):ct.setMode(k.LINE_STRIP)}else Z.isPoints?ct.setMode(k.POINTS):Z.isSprite&&ct.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))ct.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ot=Z._multiDrawStarts,Pe=Z._multiDrawCounts,Xt=Z._multiDrawCount,ot=Te?A.get(Te).bytesPerElement:1,Ln=Fe.get($).currentProgram.getUniforms();for(let Bt=0;Bt<Xt;Bt++)Ln.setValue(k,"_gl_DrawID",Bt),ct.render(Ot[Bt]/ot,Pe[Bt])}else if(Z.isInstancedMesh)ct.renderInstances(Ne,Mt,Z.count);else if(J.isInstancedBufferGeometry){let Ot=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pe=Math.min(J.instanceCount,Ot);ct.renderInstances(Ne,Mt,Pe)}else ct.render(Ne,Mt)};function Kc(C,G,J,$){L!==null&&C.isNodeMaterial&&L.setObject($,C),it===!0&&ne.setState(C,J,!1),C.transparent===!0&&C.side===Jt&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,Ws(C,G,$),C.side=bn,C.needsUpdate=!0,Ws(C,G,$),C.side=Jt):Ws(C,G,$)}this.compile=function(C,G,J=null){J===null&&(J=C),L!==null&&L.renderStart(C,G,J),y=ie.get(J),y.init(G),w.push(y),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),C!==J&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),ht=this.localClippingEnabled,it=ne.init(this.clippingPlanes,ht),it===!0&&ne.setGlobalState(this.clippingPlanes,G),L!==null&&me.render(y.state.shadowsArray,J,G);let $=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let ve=xe[Re];Kc(ve,J,G,Z),$.add(ve)}else Kc(xe,J,G,Z),$.add(xe)}),y=w.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(C,G,J=null){let $=this.compile(C,G,J);return new Promise(Z=>{function xe(){if($.forEach(function(Re){let Te=Fe.get(Re).currentProgram;(Te===void 0||Te.isReady())&&$.delete(Re)}),$.size===0){Z(C);return}setTimeout(xe,10)}Be.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Wl=null;function jp(C){Wl&&Wl(C)}function jc(){In.stop()}function Qc(){In.start()}let In=new rf;In.setAnimationLoop(jp),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(C){Wl=C,ce.setAnimationLoop(C),C===null?In.stop():In.start()},ce.addEventListener("sessionstart",jc),ce.addEventListener("sessionend",Qc),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,G);let J=ce.enabled===!0&&ce.isPresenting===!0,$=T!==null&&(D===null||J)&&T.begin(E,D);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(G),G=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,G,D),y=ie.get(C,w.length),y.init(G),y.state.textureUnits=Oe.getTextureUnits(),w.push(y),Le.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ke.setFromArrayCamera(G):Ae.setFromProjectionMatrix(Le,mi,G.reversedDepth),ht=this.localClippingEnabled,it=ne.init(this.clippingPlanes,ht),M=pe.get(C,x.length),M.init(),x.push(M),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Re=E.xr.getDepthSensingMesh();Re!==null&&Xl(Re,G,-1/0,E.sortObjects)}Xl(C,G,0,E.sortObjects),M.finish(),L!==null&&L.updateLights(y.state.lightsArray),E.sortObjects===!0&&M.sort(le,ge),yt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,yt&&Ce.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),it===!0&&ne.beginShadows();let Z=y.state.shadowsArray;if(me.render(Z,C,G),it===!0&&ne.endShadows(),($&&T.hasRenderPass())===!1){let Re=M.opaque,ve=M.transmissive;if(y.setupLights(),G.isArrayCamera){let Te=G.cameras;if(ve.length>0)for(let Ue=0,Xe=Te.length;Ue<Xe;Ue++){let nt=Te[Ue];tu(Re,ve,C,nt)}yt&&Ce.render(C);for(let Ue=0,Xe=Te.length;Ue<Xe;Ue++){let nt=Te[Ue];eu(M,C,nt,nt.viewport)}}else ve.length>0&&tu(Re,ve,C,G),yt&&Ce.render(C),eu(M,C,G)}D!==null&&N===0&&(Oe.updateMultisampleRenderTarget(D),Oe.updateRenderTargetMipmap(D)),$&&T.end(E),C.isScene===!0&&C.onAfterRender(E,C,G),_e.resetDefaultState(),F=-1,B=null,w.pop(),w.length>0?(y=w[w.length-1],Oe.setTextureUnits(y.state.textureUnits),it===!0&&ne.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,L!==null&&L.renderEnd()};function Xl(C,G,J,$){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let Re=G.isArrayCamera?ke:Ae;if(!C.frustumCulled||C.intersectsFrustum(Re)){$&&We.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Le);let ve=oe.update(C),Te=C.material;Te.visible&&M.push(C,ve,Te,J,We.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Re=G.isArrayCamera?ke:Ae;if(!C.frustumCulled||C.intersectsFrustum(Re)){let ve=oe.update(C),Te=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),We.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),We.copy(ve.boundingSphere.center)),We.applyMatrix4(C.matrixWorld).applyMatrix4(Le)),Array.isArray(Te)){let Ue=ve.groups;for(let Xe=0,nt=Ue.length;Xe<nt;Xe++){let Ne=Ue[Xe],et=Te[Ne.materialIndex];et&&et.visible&&M.push(C,ve,et,J,We.z,Ne,G)}}else Te.visible&&M.push(C,ve,Te,J,We.z,null,G)}}}let xe=C.children;for(let Re=0,ve=xe.length;Re<ve;Re++)Xl(xe[Re],G,J,$)}function eu(C,G,J,$){let{opaque:Z,transmissive:xe,transparent:Re}=C;y.setupLightsView(J),it===!0&&ne.setGlobalState(E.clippingPlanes,J),$&&ue.viewport(re.copy($)),Z.length>0&&ra(Z,G,J),xe.length>0&&ra(xe,G,J),Re.length>0&&ra(Re,G,J),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function tu(C,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[$.id]===void 0){let Ne=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[$.id]=new St(1,1,{generateMipmaps:!0,type:Ne?Rt:ci,minFilter:Hn,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let xe=y.state.transmissionRenderTarget[$.id],Re=$.viewport||re;xe.setSize(Re.z*E.transmissionResolutionScale,Re.w*E.transmissionResolutionScale);let ve=E.getRenderTarget(),Te=E.getActiveCubeFace(),Ue=E.getActiveMipmapLevel();E.setRenderTarget(xe),E.getClearColor(X),W=E.getClearAlpha(),W<1&&E.setClearColor(16777215,.5),E.clear(),yt&&Ce.render(J);let Xe=E.toneMapping;E.toneMapping=xi;let nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),y.setupLightsView($),it===!0&&ne.setGlobalState(E.clippingPlanes,$),ra(C,J,$),Oe.updateMultisampleRenderTarget(xe),Oe.updateRenderTargetMipmap(xe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let et=0,Mt=G.length;et<Mt;et++){let ft=G[et],{object:ct,geometry:Ot,material:Pe,group:Xt}=ft;if(Pe.side===Jt&&ct.layers.test($.layers)){let ot=Pe.side;Pe.side=Zt,Pe.needsUpdate=!0,iu(ct,J,$,Ot,Pe,Xt),Pe.side=ot,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&(Oe.updateMultisampleRenderTarget(xe),Oe.updateRenderTargetMipmap(xe))}E.setRenderTarget(ve,Te,Ue),E.setClearColor(X,W),nt!==void 0&&($.viewport=nt),E.toneMapping=Xe}function ra(C,G,J){let $=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,xe=C.length;Z<xe;Z++){let Re=C[Z],{object:ve,geometry:Te,group:Ue}=Re,Xe=Re.material;Xe.allowOverride===!0&&$!==null&&(Xe=$),ve.layers.test(J.layers)&&iu(ve,G,J,Te,Xe,Ue)}}function iu(C,G,J,$,Z,xe){L!==null&&Z.isNodeMaterial&&L.setObject(C,Z),C.onBeforeRender(E,G,J,$,Z,xe),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(E,G,J,$,C,xe),Z.transparent===!0&&Z.side===Jt&&Z.forceSinglePass===!1?(Z.side=Zt,Z.needsUpdate=!0,E.renderBufferDirect(J,G,$,Z,C,xe),Z.side=bn,Z.needsUpdate=!0,E.renderBufferDirect(J,G,$,Z,C,xe),Z.side=Jt):E.renderBufferDirect(J,G,$,Z,C,xe),C.onAfterRender(E,G,J,$,Z,xe)}function nu(C){let G=0;for(let J of C)J.texture!==null&&G++;return G}function Ws(C,G,J){G.isScene!==!0&&(G=Ze);let $=Fe.get(C),Z=y.state.lights,xe=y.state.shadowsArray,Re=Z.state.version,ve=te.getParameters(C,Z.state,xe,G,J,y.state.lightProbeGridArray),Te=te.getProgramCacheKey(ve),Ue=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let Xe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=R.get(C.envMap||$.environment,Xe),$.envMapRotation=$.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ue===void 0&&(C.addEventListener("dispose",Je),Ue=new Map,$.programs=Ue,$.programVariants=new Map);let nt=Ue.get(Te);if(nt!==void 0){if($.currentProgram===nt&&$.lightsStateVersion===Re)return ru(C,ve),nt}else ve.uniforms=te.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,J,ve),C.onBeforeCompile(ve,E),nt=te.acquireProgram(ve,Te),Ue.set(Te,nt),$.uniforms=ve.uniforms;let Ne=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=ne.uniform),ru(C,ve),$.needsLights=im(C),$.lightsStateVersion=Re,$.needsLights&&(Ne.ambientLightColor.value=Z.state.ambient,Ne.sunLights.value=Z.state.sun,Ne.sunLightShadows.value=Z.state.sunShadow,Ne.directionalLights.value=Z.state.directional,Ne.directionalLightShadows.value=Z.state.directionalShadow,Ne.spotLights.value=Z.state.spot,Ne.spotLightShadows.value=Z.state.spotShadow,Ne.rectAreaLights.value=Z.state.rectArea,Ne.ltc_1.value=Z.state.rectAreaLTC1,Ne.ltc_2.value=Z.state.rectAreaLTC2,Ne.pointLights.value=Z.state.point,Ne.pointLightShadows.value=Z.state.pointShadow,Ne.hemisphereLights.value=Z.state.hemi,Ne.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ne.sunShadowCascade.value=Z.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Z.state.spotLightMatrix,Ne.spotLightMap.value=Z.state.spotLightMap,Ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=nu(y.state.lightProbeGridArray),$.currentProgram=nt,$.uniformsList=null,nt}function Qp(C,G,J,$,Z){let xe=Fe.get(C),Re=xe.currentProgram.id+","+$+","+Z,ve=xe.programVariants.get(Re);return ve===void 0?(ve=Ws(C,G,J),xe.programVariants.set(Re,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=$,xe.toneMapping=Z),ve}function su(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Rs.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function ru(C,G){let J=Fe.get(C);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function em(C,G,J,$,Z){G.isScene!==!0&&(G=Ze),Oe.resetTextureUnits();let xe=G.fog,Re=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,ve=D===null?E.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:tt.workingColorSpace,Te=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ue=R.get($.envMap||Re,Te),Xe=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,nt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,Mt=!!J.morphAttributes.color,ft=xi;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ft=E.toneMapping);let ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ot=ct!==void 0?ct.length:0,Pe=Fe.get($),Xt=y.state.lights;if(it===!0&&(ht===!0||C!==B)){let mt=C===B&&$.id===F;ne.setState($,C,mt)}let ot=!1,Ln=!1;$.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Xt.state.version||Z.isBatchedMesh&&Pe.batching===!1||!Z.isBatchedMesh&&Pe.batching===!0||Z.isBatchedMesh&&Pe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Pe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Pe.instancing===!1||!Z.isInstancedMesh&&Pe.instancing===!0||Z.isSkinnedMesh&&Pe.skinning===!1||!Z.isSkinnedMesh&&Pe.skinning===!0||Z.isInstancedMesh&&Pe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Pe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Pe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Pe.instancingMorph===!1&&Z.morphTexture!==null||Pe.envMap!==Ue||$.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ne.numPlanes||Pe.numIntersection!==ne.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==nt||Pe.morphTargets!==Ne||Pe.morphNormals!==et||Pe.morphColors!==Mt||Pe.morphTargetsCount!==Ot||Pe.numLightProbeGrids!==nu(y.state.lightProbeGridArray)?ot=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==ft)&&(Ln=!0):(ot=!0,Pe.__version=$.version);let Bt=Pe.currentProgram;(ot===!0||Ln===!0)&&(Bt=Ln===!0?Qp($,G,Z,ve,ft):Ws($,G,Z),L&&$.isNodeMaterial&&L.onUpdateProgram($,Bt,Pe));let aa=!1,on=!1,Nn=!1,rt=Bt.getUniforms(),Dt=Pe.uniforms;if(ue.useProgram(Bt.program)&&(aa=!0,on=!0,Nn=!0),$.id!==F&&(F=$.id,on=!0),aa||B!==C){ue.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),rt.setValue(k,"projectionMatrix",C.projectionMatrix),rt.setValue(k,"viewMatrix",C.matrixWorldInverse);let Ct=rt.map.cameraPosition;Ct!==void 0&&Ct.setValue(k,vt.setFromMatrixPosition(C.matrixWorld)),ze.logarithmicDepthBuffer&&rt.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&rt.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,on=!0,Nn=!0)}if(Pe.needsLights&&(Xt.state.sunShadowMap.length>0&&rt.setValue(k,"sunShadowMap",Xt.state.sunShadowMap,Oe),Xt.state.directionalShadowMap.length>0&&rt.setValue(k,"directionalShadowMap",Xt.state.directionalShadowMap,Oe),Xt.state.spotShadowMap.length>0&&rt.setValue(k,"spotShadowMap",Xt.state.spotShadowMap,Oe),Xt.state.pointShadowMap.length>0&&rt.setValue(k,"pointShadowMap",Xt.state.pointShadowMap,Oe)),Z.isSkinnedMesh){rt.setOptional(k,Z,"bindMatrix"),rt.setOptional(k,Z,"bindMatrixInverse");let mt=Z.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),rt.setValue(k,"boneTexture",mt.boneTexture,Oe))}Z.isBatchedMesh&&(rt.setOptional(k,Z,"batchingTexture"),rt.setValue(k,"batchingTexture",Z._matricesTexture,Oe),rt.setOptional(k,Z,"batchingIdTexture"),rt.setValue(k,"batchingIdTexture",Z._indirectTexture,Oe),rt.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&rt.setValue(k,"batchingColorTexture",Z._colorsTexture,Oe));let Mi=J.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&O.update(Z,J,Bt),(on||Pe.receiveShadow!==Z.receiveShadow)&&(Pe.receiveShadow=Z.receiveShadow,rt.setValue(k,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Dt.envMapIntensity.value=G.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=ty()),on){if(rt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights&&tm(Dt,Nn),xe&&$.fog===!0&&fe.refreshFogUniforms(Dt,xe),fe.refreshMaterialUniforms(Dt,$,K,Q,y.state.transmissionRenderTarget[C.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let mt=S,Ct=0;for(let Ii of y.state.lightProbeGridArray)Ii.texture!==null&&(mt.textures[Ct]=Ii.texture,mt.min[Ct]=Ii.boundingBox.min,mt.max[Ct]=Ii.boundingBox.max,mt.resolution[Ct]=Ii.resolution,mt.intensity[Ct]=Ii.intensity,Ct++);for(let Ii in mt)mt[Ii].length=Ct;Dt.probesSH.value=mt.textures,Dt.probesMin.value=mt.min,Dt.probesMax.value=mt.max,Dt.probesResolution.value=mt.resolution,Dt.probesIntensity.value=mt.intensity}Rs.upload(k,su(Pe),Dt,Oe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Rs.upload(k,su(Pe),Dt,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&rt.setValue(k,"center",Z.center),rt.setValue(k,"modelViewMatrix",Z.modelViewMatrix),rt.setValue(k,"normalMatrix",Z.normalMatrix),rt.setValue(k,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let mt=$.uniformsGroups;for(let Ct=0,Ii=mt.length;Ct<Ii;Ct++){let ou=mt[Ct];be.update(ou,Bt),be.bind(ou,Bt)}}return Bt}function tm(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function im(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,G,J){let $=Fe.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Fe.get(C.texture).__webglTexture=G,Fe.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let J=Fe.get(C);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,J=0){D=C,H=G,N=J;let $=null,Z=!1,xe=!1;if(C){let ve=Fe.get(C);if(ve.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(k.FRAMEBUFFER,ve.__webglFramebuffer),re.copy(C.viewport),j.copy(C.scissor),ae=C.scissorTest,ue.viewport(re),ue.scissor(j),ue.setScissorTest(ae),F=-1;return}else if(ve.__webglFramebuffer===void 0)Oe.setupRenderTarget(C);else if(ve.__hasExternalTextures)Oe.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xe=C.depthTexture;if(ve.__boundDepthTexture!==Xe){if(Xe!==null&&Fe.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(C)}}let Te=C.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);let Ue=Fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ue[G])?$=Ue[G][J]:$=Ue[G],Z=!0):C.samples>0&&Oe.useMultisampledRTT(C)===!1?$=Fe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ue)?$=Ue[J]:$=Ue,re.copy(C.viewport),j.copy(C.scissor),ae=C.scissorTest}else re.copy(se).multiplyScalar(K).round(),j.copy(Me).multiplyScalar(K).round(),ae=ye;if(J!==0&&($=P),ue.bindFramebuffer(k.FRAMEBUFFER,$)&&ue.drawBuffers(C,$),ue.viewport(re),ue.scissor(j),ue.setScissorTest(ae),Z){let ve=Fe.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,ve.__webglTexture,J)}else if(xe){let ve=G;for(let Te=0;Te<C.textures.length;Te++){let Ue=Fe.get(C.textures[Te]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Te,Ue.__webglTexture,J,ve)}}else if(C!==null&&J!==0){let ve=Fe.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,J)}F=-1};function au(C){let G=Fe.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=ze.textureFormatReadable(C.format),G.__typeReadable=ze.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,J,$,Z,xe,Re,ve=0){if(!(C&&C.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re]),Array.isArray(Te)&&(Te=Te[0]),Te){let Ue=ue.getBoundFramebuffer(k.READ_FRAMEBUFFER);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Te);try{let Xe=C.textures[ve],nt=Xe.format,Ne=Xe.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ve);let et=au(Xe);if(et.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-$&&J>=0&&J<=C.height-Z&&k.readPixels(G,J,$,Z,de.convert(nt),de.convert(Ne),xe)}finally{ue.bindFramebuffer(k.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(C,G,J,$,Z,xe,Re,ve=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re]),Array.isArray(Te)&&(Te=Te[0]),Te)if(G>=0&&G<=C.width-$&&J>=0&&J<=C.height-Z){let Ue=ue.getBoundFramebuffer(k.READ_FRAMEBUFFER);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Te);let Xe=C.textures[ve],nt=Xe.format,Ne=Xe.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ve);let et=au(Xe);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.bufferData(k.PIXEL_PACK_BUFFER,xe.byteLength,k.STREAM_READ),k.readPixels(G,J,$,Z,de.convert(nt),de.convert(Ne),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(k.READ_FRAMEBUFFER,Ue);let ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Pd(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,xe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Mt),k.deleteSync(ft),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,J=0){let $=Math.pow(2,-J),Z=Math.floor(C.image.width*$),xe=Math.floor(C.image.height*$),Re=G!==null?G.x:0,ve=G!==null?G.y:0;Oe.setTexture2D(C,0),ue.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Re,ve,Z,xe),ue.unbindTexture()},this.copyTextureToTexture=function(C,G,J=null,$=null,Z=0,xe=0){let Re,ve,Te,Ue,Xe,nt,Ne,et,Mt,ft=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(J!==null)Re=J.max.x-J.min.x,ve=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,Ue=J.min.x,Xe=J.min.y,nt=J.isBox3?J.min.z:0;else{let rt=Math.pow(2,-Z);Re=Math.floor(C.width*rt),ve=Math.floor(C.height*rt),C.isDataArrayTexture?Te=ft.depth:C.isData3DTexture?Te=Math.floor(ft.depth*rt):Te=1,Ue=0,Xe=0,nt=0}$!==null?(Ne=$.x,et=$.y,Mt=$.z):(Ne=0,et=0,Mt=0);let ct=de.convert(G.format),Ot=de.convert(G.type),Pe;G.isData3DTexture?(Oe.setTexture3D(G,0),Pe=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Oe.setTexture2DArray(G,0),Pe=k.TEXTURE_2D_ARRAY):(Oe.setTexture2D(G,0),Pe=k.TEXTURE_2D),ue.activeTexture(k.TEXTURE0),ue.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),ue.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ue.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let Xt=ue.getParameter(k.UNPACK_ROW_LENGTH),ot=ue.getParameter(k.UNPACK_IMAGE_HEIGHT),Ln=ue.getParameter(k.UNPACK_SKIP_PIXELS),Bt=ue.getParameter(k.UNPACK_SKIP_ROWS),aa=ue.getParameter(k.UNPACK_SKIP_IMAGES);ue.pixelStorei(k.UNPACK_ROW_LENGTH,ft.width),ue.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft.height),ue.pixelStorei(k.UNPACK_SKIP_PIXELS,Ue),ue.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),ue.pixelStorei(k.UNPACK_SKIP_IMAGES,nt);let on=C.isDataArrayTexture||C.isData3DTexture,Nn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let rt=Fe.get(C),Dt=Fe.get(G),Mi=Fe.get(rt.__renderTarget),mt=Fe.get(Dt.__renderTarget);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Ct=0;Ct<Te;Ct++)on&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,Z,nt+Ct),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,xe,Mt+Ct)),k.blitFramebuffer(Ue,Xe,Ue+Re,Xe+ve,Ne,et,Ne+Re,et+ve,k.DEPTH_BUFFER_BIT,k.NEAREST);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Fe.has(C)){let rt=Fe.get(C),Dt=Fe.get(G);ue.bindFramebuffer(k.READ_FRAMEBUFFER,U),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Mi=0;Mi<Te;Mi++)on?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.__webglTexture,Z,nt+Mi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rt.__webglTexture,Z),Nn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.__webglTexture,xe,Mt+Mi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dt.__webglTexture,xe),Z!==0?k.blitFramebuffer(Ue,Xe,Ue+Re,Xe+ve,Ne,et,Ne+Re,et+ve,k.COLOR_BUFFER_BIT,k.NEAREST):Nn?k.copyTexSubImage3D(Pe,xe,Ne,et,Mt+Mi,Ue,Xe,Re,ve):k.copyTexSubImage2D(Pe,xe,Ne,et,Ue,Xe,Re,ve);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Nn?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Pe,xe,Ne,et,Mt,Re,ve,Te,ct,Ot,ft.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Pe,xe,Ne,et,Mt,ft.width,ft.height,Te,ct,ft.data):k.texSubImage3D(Pe,xe,Ne,et,Mt,Re,ve,Te,ct,Ot,ft):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,xe,Ne,et,Re,ve,ct,Ot,ft.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,xe,Ne,et,ft.width,ft.height,ct,ft.data):k.texSubImage2D(k.TEXTURE_2D,xe,Ne,et,Re,ve,ct,Ot,ft);ue.pixelStorei(k.UNPACK_ROW_LENGTH,Xt),ue.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot),ue.pixelStorei(k.UNPACK_SKIP_PIXELS,Ln),ue.pixelStorei(k.UNPACK_SKIP_ROWS,Bt),ue.pixelStorei(k.UNPACK_SKIP_IMAGES,aa),xe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(Pe),ue.unbindTexture()},this.initRenderTarget=function(C){Fe.get(C).__webglFramebuffer===void 0&&Oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Oe.setTextureCube(C,0):C.isData3DTexture?Oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Oe.setTexture2DArray(C,0):Oe.setTexture2D(C,0),ue.unbindTexture()},this.resetState=function(){H=0,N=0,D=null,ue.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var gf=new Map,ul=new Ie;function Tn(i){let e=gf.get(i);return e||(ul.set(i),e=[ul.r,ul.g,ul.b],gf.set(i,e)),e}function qn(i,e,t){return"#"+new Ie(i).lerp(new Ie(e),t).getHexString()}function iy(i,e){if(i.depth>0)return 4;let t=i.importance;return t>=Math.max(.9,1-3.5/e)?0:t>=Math.max(.8,1-10/e)?1:t>=Math.max(.4,1-60/e)?2:t>=.15?3:4}function pc(i,e={}){let t=new Set(i.groups.map(n=>n.grouping));return i.layers.map(n=>{let s=Object.hasOwn(e,n.id)?e[n.id]:void 0;return typeof s=="string"&&t.has(s)?s:n.grouping})}function ny(i,e,t,n){let s=new Map;for(let o of i.layers)for(let l of o.nodes)l.parent!==void 0&&s.set(l.id,l.parent);if(s.size===0)return;let r=o=>{let l=o;for(let h=s.get(l);h!==void 0;h=s.get(l))l=h;return l},a=o=>{let l=0;for(let h=s.get(o);h!==void 0;h=s.get(h))l++;return l};i.layers.forEach((o,l)=>{let h=n[l],c=new Map;for(let u of o.nodes){if(u.parent===void 0)continue;let d=c.get(u.parent);d?d.push(u):c.set(u.parent,[u])}let p=[...c.keys()].sort((u,d)=>a(u)-a(d));for(let u of p){let d=c.get(u),m=t.get(u),v=eh(d,i,r),g=new Map;for(let f of v.mapped){let _=t.get(f.target);for(let b of f.ids)g.set(b,_===void 0?-1:e[_].group)}for(let f of v.keys)g.set(f,m===void 0?-1:e[m].group);for(let f of d){let _=h===o.grouping?f.group!==void 0:h!==void 0&&!!f.groups&&Object.hasOwn(f.groups,h),b=t.get(f.id);_||b===void 0||(e[b].group=g.get(f.id)??-1)}}})}function mc(i,e,t=fi,n={}){let s=[],r=[],a=new Map,o=new Map(i.groups.map((y,x)=>[y.id,x])),l=pc(i,n);i.layers.forEach((y,x)=>{let w=y.nodes.filter(P=>P.parent===void 0).length,T=l[x],E=T===y.grouping,I=new Map(y.nodes.map(P=>[P.id,P])),L=P=>{for(let U=0;P&&U<64;U++,P=P.parent===void 0?void 0:I.get(P.parent))if(T!==void 0&&P.groups&&Object.hasOwn(P.groups,T))return P.groups[T]};for(let P of y.nodes){let U=e.nodes.get(P.id);if(!U)continue;let z=E?void 0:L(P),H=E?U.group:z===void 0?-1:o.get(z)??-1;a.set(P.id,s.length),s.push({id:P.id,layer:x,shape:P.shape??"bead",r:U.r,group:H,mono:!!P.mono,mag:iy(U,w)}),r.push(P)}}),ny(i,s,a,l);let h=[],c=[],p=[],u=[],d=[],m=(y,x,w,T,E=null)=>{let I=a.get(y),L=a.get(x);I!==void 0&&L!==void 0&&I!==L&&(h.push({s:I,t:L,kind:w}),d.push(T),c.push(T?.type??""),u.push(T?.id??""),p.push(E))};i.layers.forEach(y=>{for(let x of y.nodes)x.parent!==void 0&&m(x.parent,x.id,"contain",null);for(let x of y.edges??[])m(x.source,x.target,"intra",x)});for(let y of i.links)m(y.source,y.target,"cross",y,e.linkClass.get(y.id)??null);let v=s.map(()=>[]),g=s.map(()=>[]),f=new Map;h.forEach((y,x)=>{v[y.s].push(y.t),v[y.t].push(y.s),g[y.s].push(x),g[y.t].push(x),f.set(`${y.s},${y.t}`,x),f.has(`${y.t},${y.s}`)||f.set(`${y.t},${y.s}`,x)});let _=i.groups.map(y=>t.scheme==="light"?Kl(y.color):y.color),b=Math.max(e.anchor,0),S={nodes:s,edges:h,layers:i.layers.length,anchor:b,plates:{anchor:b,groups:i.groups.map((y,x)=>({color:_[x],name:y.name,angle:e.groups[x]?.angle??0})),territories:[...new Set(i.layers[b]?.nodes.map(y=>e.nodes.get(y.id)?.group??-1).filter(y=>y>=0))],greyNames:i.layers[b]!==void 0&&l[b]!==i.layers[b].grouping,plates:i.layers.map((y,x)=>{let w=s.filter(T=>T.layer===x);return{index:x,radius:e.radii[x]??12,name:y.name,count:i.layers[x].nodes.filter(T=>T.parent===void 0).length,tone:x===b?t.tone.primary:t.tone.aligned,nodes:w.map(T=>{let E=e.nodes.get(T.id);return{x:E.x,z:E.z,group:T.group,weight:E.importance}})}})}},M=s.map(y=>e.nodes.get(y.id)?.blocks??[]);return{data:i,layout:e,base:{nodes:s,edges:h},specs:r,index:a,adj:v,incident:g,edgeAt:f,edgeTag:c,edgeId:u,edgeSpec:d,edgeClass:p,groupColors:_,blocksOf:M,renderer:S,theme:t,coloring:l}}function xf(i,e){let t=i.base.nodes[e];return qn(t.group>=0?i.groupColors[t.group]:i.theme.ungrouped,"#ffffff",i.theme.starWhite)}function sy(i){let e=+this._x.call(null,i),t=+this._y.call(null,i);return _f(this.cover(e,t),e,t,i)}function _f(i,e,t,n){if(isNaN(e)||isNaN(t))return i;var s,r=i._root,a={data:n},o=i._x0,l=i._y0,h=i._x1,c=i._y1,p,u,d,m,v,g,f,_;if(!r)return i._root=a,i;for(;r.length;)if((v=e>=(p=(o+h)/2))?o=p:h=p,(g=t>=(u=(l+c)/2))?l=u:c=u,s=r,!(r=r[f=g<<1|v]))return s[f]=a,i;if(d=+i._x.call(null,r.data),m=+i._y.call(null,r.data),e===d&&t===m)return a.next=r,s?s[f]=a:i._root=a,i;do s=s?s[f]=new Array(4):i._root=new Array(4),(v=e>=(p=(o+h)/2))?o=p:h=p,(g=t>=(u=(l+c)/2))?l=u:c=u;while((f=g<<1|v)===(_=(m>=u)<<1|d>=p));return s[_]=r,s[f]=a,i}function ry(i){Array.isArray(i)||(i=Array.from(i));let e=i.length,t=new Float64Array(e),n=new Float64Array(e),s=1/0,r=s,a=-s,o=a;for(let l=0,h,c,p;l<e;++l){if(isNaN(c=+this._x.call(null,h=i[l]))||isNaN(p=+this._y.call(null,h))){t[l]=NaN;continue}t[l]=c,n[l]=p,c<s&&(s=c),c>a&&(a=c),p<r&&(r=p),p>o&&(o=p)}if(s>a||r>o)return this;this.cover(s,r).cover(a,o);for(let l=0;l<e;++l)_f(this,t[l],n[l],i[l]);return this}function ay(i,e){if(isNaN(i=+i)||isNaN(e=+e))return this;var t=this._x0,n=this._y0,s=this._x1,r=this._y1;if(isNaN(t))s=(t=Math.floor(i))+1,r=(n=Math.floor(e))+1;else{for(var a=s-t||1,o=this._root,l,h;t>i||i>=s||n>e||e>=r;)switch(h=(e<n)<<1|i<t,l=new Array(4),l[h]=o,o=l,a*=2,h){case 0:s=t+a,r=n+a;break;case 1:t=s-a,r=n+a;break;case 2:s=t+a,n=r-a;break;case 3:t=s-a,n=r-a;break}this._root&&this._root.length&&(this._root=o)}return this._x0=t,this._y0=n,this._x1=s,this._y1=r,this}function oy(){var i=[];return this.visit(function(e){if(!e.length)do i.push(e.data);while(e=e.next)}),i}function ly(i){return arguments.length?this.cover(+i[0][0],+i[0][1]).cover(+i[1][0],+i[1][1]):isNaN(this._x0)?void 0:[[this._x0,this._y0],[this._x1,this._y1]]}function Kt(i,e,t,n,s){this.node=i,this.x0=e,this.y0=t,this.x1=n,this.y1=s}function hy(i,e,t){var n,s=this._x0,r=this._y0,a,o,l,h,c=this._x1,p=this._y1,u=[],d=this._root,m,v;for(d&&u.push(new Kt(d,s,r,c,p)),t==null?t=1/0:(s=i-t,r=e-t,c=i+t,p=e+t,t*=t);m=u.pop();)if(!(!(d=m.node)||(a=m.x0)>c||(o=m.y0)>p||(l=m.x1)<s||(h=m.y1)<r))if(d.length){var g=(a+l)/2,f=(o+h)/2;u.push(new Kt(d[3],g,f,l,h),new Kt(d[2],a,f,g,h),new Kt(d[1],g,o,l,f),new Kt(d[0],a,o,g,f)),(v=(e>=f)<<1|i>=g)&&(m=u[u.length-1],u[u.length-1]=u[u.length-1-v],u[u.length-1-v]=m)}else{var _=i-+this._x.call(null,d.data),b=e-+this._y.call(null,d.data),S=_*_+b*b;if(S<t){var M=Math.sqrt(t=S);s=i-M,r=e-M,c=i+M,p=e+M,n=d.data}}return n}function cy(i){if(isNaN(c=+this._x.call(null,i))||isNaN(p=+this._y.call(null,i)))return this;var e,t=this._root,n,s,r,a=this._x0,o=this._y0,l=this._x1,h=this._y1,c,p,u,d,m,v,g,f;if(!t)return this;if(t.length)for(;;){if((m=c>=(u=(a+l)/2))?a=u:l=u,(v=p>=(d=(o+h)/2))?o=d:h=d,e=t,!(t=t[g=v<<1|m]))return this;if(!t.length)break;(e[g+1&3]||e[g+2&3]||e[g+3&3])&&(n=e,f=g)}for(;t.data!==i;)if(s=t,!(t=t.next))return this;return(r=t.next)&&delete t.next,s?(r?s.next=r:delete s.next,this):e?(r?e[g]=r:delete e[g],(t=e[0]||e[1]||e[2]||e[3])&&t===(e[3]||e[2]||e[1]||e[0])&&!t.length&&(n?n[f]=t:this._root=t),this):(this._root=r,this)}function uy(i){for(var e=0,t=i.length;e<t;++e)this.remove(i[e]);return this}function dy(){return this._root}function fy(){var i=0;return this.visit(function(e){if(!e.length)do++i;while(e=e.next)}),i}function py(i){var e=[],t,n=this._root,s,r,a,o,l;for(n&&e.push(new Kt(n,this._x0,this._y0,this._x1,this._y1));t=e.pop();)if(!i(n=t.node,r=t.x0,a=t.y0,o=t.x1,l=t.y1)&&n.length){var h=(r+o)/2,c=(a+l)/2;(s=n[3])&&e.push(new Kt(s,h,c,o,l)),(s=n[2])&&e.push(new Kt(s,r,c,h,l)),(s=n[1])&&e.push(new Kt(s,h,a,o,c)),(s=n[0])&&e.push(new Kt(s,r,a,h,c))}return this}function my(i){var e=[],t=[],n;for(this._root&&e.push(new Kt(this._root,this._x0,this._y0,this._x1,this._y1));n=e.pop();){var s=n.node;if(s.length){var r,a=n.x0,o=n.y0,l=n.x1,h=n.y1,c=(a+l)/2,p=(o+h)/2;(r=s[0])&&e.push(new Kt(r,a,o,c,p)),(r=s[1])&&e.push(new Kt(r,c,o,l,p)),(r=s[2])&&e.push(new Kt(r,a,p,c,h)),(r=s[3])&&e.push(new Kt(r,c,p,l,h))}t.push(n)}for(;n=t.pop();)i(n.node,n.x0,n.y0,n.x1,n.y1);return this}function gy(i){return i[0]}function xy(i){return arguments.length?(this._x=i,this):this._x}function vy(i){return i[1]}function _y(i){return arguments.length?(this._y=i,this):this._y}function dl(i,e,t){var n=new gc(e??gy,t??vy,NaN,NaN,NaN,NaN);return i==null?n:n.addAll(i)}function gc(i,e,t,n,s,r){this._x=i,this._y=e,this._x0=t,this._y0=n,this._x1=s,this._y1=r,this._root=void 0}function vf(i){for(var e={data:i.data},t=e;i=i.next;)t=t.next={data:i.data};return e}var jt=dl.prototype=gc.prototype;jt.copy=function(){var i=new gc(this._x,this._y,this._x0,this._y0,this._x1,this._y1),e=this._root,t,n;if(!e)return i;if(!e.length)return i._root=vf(e),i;for(t=[{source:e,target:i._root=new Array(4)}];e=t.pop();)for(var s=0;s<4;++s)(n=e.source[s])&&(n.length?t.push({source:n,target:e.target[s]=new Array(4)}):e.target[s]=vf(n));return i};jt.add=sy;jt.addAll=ry;jt.cover=ay;jt.data=oy;jt.extent=ly;jt.find=hy;jt.remove=cy;jt.removeAll=uy;jt.root=dy;jt.size=fy;jt.visit=py;jt.visitAfter=my;jt.x=xy;jt.y=_y;var yy={value:()=>{}};function xc(){for(var i=0,e=arguments.length,t={},n;i<e;++i){if(!(n=arguments[i]+"")||n in t||/[\s.]/.test(n))throw new Error("illegal type: "+n);t[n]=[]}return new fl(t)}function fl(i){this._=i}function My(i,e){return i.trim().split(/^|\s+/).map(function(t){var n="",s=t.indexOf(".");if(s>=0&&(n=t.slice(s+1),t=t.slice(0,s)),t&&!e.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:n}})}fl.prototype=xc.prototype={constructor:fl,on:function(i,e){var t=this._,n=My(i+"",t),s,r=-1,a=n.length;if(arguments.length<2){for(;++r<a;)if((s=(i=n[r]).type)&&(s=by(t[s],i.name)))return s;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++r<a;)if(s=(i=n[r]).type)t[s]=yf(t[s],i.name,e);else if(e==null)for(s in t)t[s]=yf(t[s],i.name,null);return this},copy:function(){var i={},e=this._;for(var t in e)i[t]=e[t].slice();return new fl(i)},call:function(i,e){if((s=arguments.length-2)>0)for(var t=new Array(s),n=0,s,r;n<s;++n)t[n]=arguments[n+2];if(!this._.hasOwnProperty(i))throw new Error("unknown type: "+i);for(r=this._[i],n=0,s=r.length;n<s;++n)r[n].value.apply(e,t)},apply:function(i,e,t){if(!this._.hasOwnProperty(i))throw new Error("unknown type: "+i);for(var n=this._[i],s=0,r=n.length;s<r;++s)n[s].value.apply(e,t)}};function by(i,e){for(var t=0,n=i.length,s;t<n;++t)if((s=i[t]).name===e)return s.value}function yf(i,e,t){for(var n=0,s=i.length;n<s;++n)if(i[n].name===e){i[n]=yy,i=i.slice(0,n).concat(i.slice(n+1));break}return t!=null&&i.push({name:e,value:t}),i}var Ls=0,zr=0,kr=0,bf=1e3,pl,Gr,ml=0,Yn=0,gl=0,Vr=typeof performance=="object"&&performance.now?performance:Date,Sf=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(i){setTimeout(i,17)};function wf(){return Yn||(Sf(Sy),Yn=Vr.now()+gl)}function Sy(){Yn=0}function vc(){this._call=this._time=this._next=null}vc.prototype=yc.prototype={constructor:vc,restart:function(i,e,t){if(typeof i!="function")throw new TypeError("callback is not a function");t=(t==null?wf():+t)+(e==null?0:+e),!this._next&&Gr!==this&&(Gr?Gr._next=this:pl=this,Gr=this),this._call=i,this._time=t,_c()},stop:function(){this._call&&(this._call=null,this._time=1/0,_c())}};function yc(i,e,t){var n=new vc;return n.restart(i,e,t),n}function wy(){wf(),++Ls;for(var i=pl,e;i;)(e=Yn-i._time)>=0&&i._call.call(void 0,e),i=i._next;--Ls}function Mf(){Yn=(ml=Vr.now())+gl,Ls=zr=0;try{wy()}finally{Ls=0,Ay(),Yn=0}}function Ty(){var i=Vr.now(),e=i-ml;e>bf&&(gl-=e,ml=i)}function Ay(){for(var i,e=pl,t,n=1/0;e;)e._call?(n>e._time&&(n=e._time),i=e,e=e._next):(t=e._next,e._next=null,e=i?i._next=t:pl=t);Gr=i,_c(n)}function _c(i){if(!Ls){zr&&(zr=clearTimeout(zr));var e=i-Yn;e>24?(i<1/0&&(zr=setTimeout(Mf,Math.ceil(i-Vr.now()-gl)+1)),kr&&(kr=clearInterval(kr))):(kr||(ml=Vr.now(),kr=setInterval(Ty,bf)),Ls=1,Sf(Mf))}}function Qt(i){return function(){return i}}function An(i){return(i()-.5)*1e-6}function Ey(i){return i.x+i.vx}function Cy(i){return i.y+i.vy}function Hr(i){var e,t,n,s=1,r=1;typeof i!="function"&&(i=Qt(i==null?1:+i));function a(){for(var h,c=e.length,p,u,d,m,v,g,f=0;f<r;++f)for(p=dl(e,Ey,Cy).visitAfter(o),h=0;h<c;++h)u=e[h],v=t[u.index],g=v*v,d=u.x+u.vx,m=u.y+u.vy,p.visit(_);function _(b,S,M,y,x){var w=b.data,T=b.r,E=v+T;if(w){if(w.index>u.index){var I=d-w.x-w.vx,L=m-w.y-w.vy,P=I*I+L*L;P<E*E&&(I===0&&(I=An(n),P+=I*I),L===0&&(L=An(n),P+=L*L),P=(E-(P=Math.sqrt(P)))/P*s,u.vx+=(I*=P)*(E=(T*=T)/(g+T)),u.vy+=(L*=P)*E,w.vx-=I*(E=1-E),w.vy-=L*E)}return}return S>d+E||y<d-E||M>m+E||x<m-E}}function o(h){if(h.data)return h.r=t[h.data.index];for(var c=h.r=0;c<4;++c)h[c]&&h[c].r>h.r&&(h.r=h[c].r)}function l(){if(e){var h,c=e.length,p;for(t=new Array(c),h=0;h<c;++h)p=e[h],t[p.index]=+i(p,h,e)}}return a.initialize=function(h,c){e=h,n=c,l()},a.iterations=function(h){return arguments.length?(r=+h,a):r},a.strength=function(h){return arguments.length?(s=+h,a):s},a.radius=function(h){return arguments.length?(i=typeof h=="function"?h:Qt(+h),l(),a):i},a}function Ry(i){return i.index}function Tf(i,e){var t=i.get(e);if(!t)throw new Error("node not found: "+e);return t}function xl(i){var e=Ry,t=p,n,s=Qt(30),r,a,o,l,h,c=1;i==null&&(i=[]);function p(g){return 1/Math.min(o[g.source.index],o[g.target.index])}function u(g){for(var f=0,_=i.length;f<c;++f)for(var b=0,S,M,y,x,w,T,E;b<_;++b)S=i[b],M=S.source,y=S.target,x=y.x+y.vx-M.x-M.vx||An(h),w=y.y+y.vy-M.y-M.vy||An(h),T=Math.sqrt(x*x+w*w),T=(T-r[b])/T*g*n[b],x*=T,w*=T,y.vx-=x*(E=l[b]),y.vy-=w*E,M.vx+=x*(E=1-E),M.vy+=w*E}function d(){if(a){var g,f=a.length,_=i.length,b=new Map(a.map((M,y)=>[e(M,y,a),M])),S;for(g=0,o=new Array(f);g<_;++g)S=i[g],S.index=g,typeof S.source!="object"&&(S.source=Tf(b,S.source)),typeof S.target!="object"&&(S.target=Tf(b,S.target)),o[S.source.index]=(o[S.source.index]||0)+1,o[S.target.index]=(o[S.target.index]||0)+1;for(g=0,l=new Array(_);g<_;++g)S=i[g],l[g]=o[S.source.index]/(o[S.source.index]+o[S.target.index]);n=new Array(_),m(),r=new Array(_),v()}}function m(){if(a)for(var g=0,f=i.length;g<f;++g)n[g]=+t(i[g],g,i)}function v(){if(a)for(var g=0,f=i.length;g<f;++g)r[g]=+s(i[g],g,i)}return u.initialize=function(g,f){a=g,h=f,d()},u.links=function(g){return arguments.length?(i=g,d(),u):i},u.id=function(g){return arguments.length?(e=g,u):e},u.iterations=function(g){return arguments.length?(c=+g,u):c},u.strength=function(g){return arguments.length?(t=typeof g=="function"?g:Qt(+g),m(),u):t},u.distance=function(g){return arguments.length?(s=typeof g=="function"?g:Qt(+g),v(),u):s},u}var Py=1664525,Iy=1013904223,Af=4294967296;function Ly(){let i=1;return()=>(i=(Py*i+Iy)%Af)/Af}function Ny(i){return i.x}function Dy(i){return i.y}var Fy=10,Uy=Math.PI*(3-Math.sqrt(5));function Wr(i){var e,t=1,n=.001,s=1-Math.pow(n,1/300),r=0,a=.6,o=new Map,l=yc(p),h=xc("tick","end"),c=Ly();i==null&&(i=[]);function p(){u(),h.call("tick",e),t<n&&(l.stop(),h.call("end",e))}function u(v){var g,f=i.length,_;v===void 0&&(v=1);for(var b=0;b<v;++b)for(t+=(r-t)*s,o.forEach(function(S){S(t)}),g=0;g<f;++g)_=i[g],_.fx==null?_.x+=_.vx*=a:(_.x=_.fx,_.vx=0),_.fy==null?_.y+=_.vy*=a:(_.y=_.fy,_.vy=0);return e}function d(){for(var v=0,g=i.length,f;v<g;++v){if(f=i[v],f.index=v,f.fx!=null&&(f.x=f.fx),f.fy!=null&&(f.y=f.fy),isNaN(f.x)||isNaN(f.y)){var _=Fy*Math.sqrt(.5+v),b=v*Uy;f.x=_*Math.cos(b),f.y=_*Math.sin(b)}(isNaN(f.vx)||isNaN(f.vy))&&(f.vx=f.vy=0)}}function m(v){return v.initialize&&v.initialize(i,c),v}return d(),e={tick:u,restart:function(){return l.restart(p),e},stop:function(){return l.stop(),e},nodes:function(v){return arguments.length?(i=v,d(),o.forEach(m),e):i},alpha:function(v){return arguments.length?(t=+v,e):t},alphaMin:function(v){return arguments.length?(n=+v,e):n},alphaDecay:function(v){return arguments.length?(s=+v,e):+s},alphaTarget:function(v){return arguments.length?(r=+v,e):r},velocityDecay:function(v){return arguments.length?(a=1-v,e):1-a},randomSource:function(v){return arguments.length?(c=v,o.forEach(m),e):c},force:function(v,g){return arguments.length>1?(g==null?o.delete(v):o.set(v,m(g)),e):o.get(v)},find:function(v,g,f){var _=0,b=i.length,S,M,y,x,w;for(f==null?f=1/0:f*=f,_=0;_<b;++_)x=i[_],S=v-x.x,M=g-x.y,y=S*S+M*M,y<f&&(w=x,f=y);return w},on:function(v,g){return arguments.length>1?(h.on(v,g),e):h.on(v)}}}function vl(){var i,e,t,n,s=Qt(-30),r,a=1,o=1/0,l=.81;function h(d){var m,v=i.length,g=dl(i,Ny,Dy).visitAfter(p);for(n=d,m=0;m<v;++m)e=i[m],g.visit(u)}function c(){if(i){var d,m=i.length,v;for(r=new Array(m),d=0;d<m;++d)v=i[d],r[v.index]=+s(v,d,i)}}function p(d){var m=0,v,g,f=0,_,b,S;if(d.length){for(_=b=S=0;S<4;++S)(v=d[S])&&(g=Math.abs(v.value))&&(m+=v.value,f+=g,_+=g*v.x,b+=g*v.y);d.x=_/f,d.y=b/f}else{v=d,v.x=v.data.x,v.y=v.data.y;do m+=r[v.data.index];while(v=v.next)}d.value=m}function u(d,m,v,g){if(!d.value)return!0;var f=d.x-e.x,_=d.y-e.y,b=g-m,S=f*f+_*_;if(b*b/l<S)return S<o&&(f===0&&(f=An(t),S+=f*f),_===0&&(_=An(t),S+=_*_),S<a&&(S=Math.sqrt(a*S)),e.vx+=f*d.value*n/S,e.vy+=_*d.value*n/S),!0;if(d.length||S>=o)return;(d.data!==e||d.next)&&(f===0&&(f=An(t),S+=f*f),_===0&&(_=An(t),S+=_*_),S<a&&(S=Math.sqrt(a*S)));do d.data!==e&&(b=r[d.data.index]*n/S,e.vx+=f*b,e.vy+=_*b);while(d=d.next)}return h.initialize=function(d,m){i=d,t=m,c()},h.strength=function(d){return arguments.length?(s=typeof d=="function"?d:Qt(+d),c(),h):s},h.distanceMin=function(d){return arguments.length?(a=d*d,h):Math.sqrt(a)},h.distanceMax=function(d){return arguments.length?(o=d*d,h):Math.sqrt(o)},h.theta=function(d){return arguments.length?(l=d*d,h):Math.sqrt(l)},h}function Xr(i){var e=Qt(.1),t,n,s;typeof i!="function"&&(i=Qt(i==null?0:+i));function r(o){for(var l=0,h=t.length,c;l<h;++l)c=t[l],c.vx+=(s[l]-c.x)*n[l]*o}function a(){if(t){var o,l=t.length;for(n=new Array(l),s=new Array(l),o=0;o<l;++o)n[o]=isNaN(s[o]=+i(t[o],o,t))?0:+e(t[o],o,t)}}return r.initialize=function(o){t=o,a()},r.strength=function(o){return arguments.length?(e=typeof o=="function"?o:Qt(+o),a(),r):e},r.x=function(o){return arguments.length?(i=typeof o=="function"?o:Qt(+o),a(),r):i},r}function qr(i){var e=Qt(.1),t,n,s;typeof i!="function"&&(i=Qt(i==null?0:+i));function r(o){for(var l=0,h=t.length,c;l<h;++l)c=t[l],c.vy+=(s[l]-c.y)*n[l]*o}function a(){if(t){var o,l=t.length;for(n=new Array(l),s=new Array(l),o=0;o<l;++o)n[o]=isNaN(s[o]=+i(t[o],o,t))?0:+e(t[o],o,t)}}return r.initialize=function(o){t=o,a()},r.strength=function(o){return arguments.length?(e=typeof o=="function"?o:Qt(+o),a(),r):e},r.y=function(o){return arguments.length?(i=typeof o=="function"?o:Qt(+o),a(),r):i},r}function Oy(i,e){let{R:t,rOf:n,out:s}=e;if(i.length===0)return;let r=t*1.06,a=[],o=[];for(let p of i){let u=0,d=0;for(let m of e.linkedPlaced(p.id,!1)){let v=Math.hypot(m.x,m.z);v<1e-6||(u+=m.x/v,d+=m.z/v)}Math.hypot(u,d)<1e-6?o.push(p):a.push({id:p.id,a:Math.atan2(d,u),r:n(p)})}let l=()=>a.sort((p,u)=>p.a-u.a||(p.id<u.id?-1:1)),h=(p,u)=>(p.r+u.r+2.2)/r,c=()=>{if(!(a.length<2))if(l(),a.reduce((p,u,d)=>p+h(u,a[(d+1)%a.length]),0)>=ii){let p=a[0].a;a.forEach((u,d)=>u.a=ln(p+ii*d/a.length))}else{for(let p=0;p<400;p++){let u=!1;for(let d=0;d<a.length;d++){let m=a[d],v=a[(d+1)%a.length],g=v.a-m.a;d===a.length-1&&(g+=ii);let f=h(m,v);if(g<f-1e-9){let _=(f-g)/2;m.a-=_,v.a+=_,u=!0}}for(let d of a)d.a=ln(d.a);if(l(),!u)break}for(let p of a)p.a=ln(p.a)}};c();for(let p of o){if(a.length===0){a.push({id:p.id,a:-Math.PI/2,r:n(p)});continue}l();let u=0,d=-1;for(let m=0;m<a.length;m++){let v=a[(m+1)%a.length].a-a[m].a;m===a.length-1&&(v+=ii),v>d&&(d=v,u=m)}a.push({id:p.id,a:ln(a[u].a+d/2),r:n(p)})}c();for(let p of a)s.set(p.id,{x:Math.cos(p.a)*r,z:Math.sin(p.a)*r})}function By(i,e,t){let{R:n,rOf:s,out:r}=t;if(i.length===0)return;let a=new Map,o=new Map,l=(b,S,M)=>{let y=b.get(S);y?y.push(M):b.set(S,[M])};for(let b of e)l(a,b.anchor,b),l(o,b.aligned,b);let h=new Set,c=new Set;for(let b of[...a.keys()].sort()){let S=[...a.get(b)].sort((M,y)=>Number(y.primary)-Number(M.primary)||y.weight-M.weight||o.get(M.aligned).length-o.get(y.aligned).length||(M.aligned<y.aligned?-1:M.aligned>y.aligned?1:M.index-y.index))[0];h.add(S.index),c.add(S.aligned)}for(let b of[...o.keys()].sort()){if(c.has(b))continue;let S=[...o.get(b)].sort((M,y)=>Number(y.primary)-Number(M.primary)||y.weight-M.weight||a.get(M.anchor).length-a.get(y.anchor).length||(M.anchor<y.anchor?-1:M.anchor>y.anchor?1:M.index-y.index))[0];h.add(S.index)}let p=new Map,u=b=>{let S=b;for(;p.get(S)!==S;)S=p.get(S);let M=b;for(;p.get(M)!==S;){let y=p.get(M);p.set(M,S),M=y}return S};for(let b of e)p.has(b.anchor)||p.set(b.anchor,b.anchor),p.has(b.aligned)||p.set(b.aligned,b.aligned);for(let b of e){if(!h.has(b.index))continue;let S=u(b.anchor),M=u(b.aligned);S!==M&&p.set(S>M?S:M,S>M?M:S)}let d=new Map;for(let b of[...p.keys()].sort()){let S=u(b),M=d.get(S)??{anchors:[],aligned:[]};d.set(S,M),a.has(b)?M.anchors.push(b):M.aligned.push(b)}for(let b of[...d.keys()].sort()){let S=d.get(b),M=t.blocks.length,y=S.anchors.length===1?S.aligned.length===1?"one-one":"one-many":S.aligned.length===1?"many-one":"many-many",x=jl(S.anchors.map(w=>r.get(w)));t.blocks.push({index:M,type:y,anchors:S.anchors,aligned:S.aligned,anchorLayer:t.layerOf(S.anchors[0]),alignedLayer:t.li,center:[x.x,x.z]});for(let w of[...S.anchors,...S.aligned]){let T=t.blocksOf.get(w);T?T.push(M):t.blocksOf.set(w,[M])}}let m=b=>u(b);for(let b of e)t.linkClass.set(b.id,h.has(b.index)?"primary":m(b.anchor)===m(b.aligned)?"inner":"outer");let v=i.filter(b=>o.has(b.id)),g=v.map(b=>{let S=0,M=0,y=0,x=m(b.id);for(let T of o.get(b.id)){if(m(T.anchor)!==x)continue;let E=r.get(T.anchor);S+=E.x*T.weight,M+=E.z*T.weight,y+=T.weight}let w=d.get(x);return{id:b.id,tx:S/y,tz:M/y,x:S/y,z:M/y,pinned:w.anchors.length===1&&w.aligned.length===1}}),f=new Map;for(let b of g){let S=`${Math.round(b.tx*4)},${Math.round(b.tz*4)}`,M=f.get(S);M?M.push(b):f.set(S,[b])}for(let b of f.values()){if(b.length<2)continue;let S=1.2+.32*b.length,M=Xs(b[0].id+"#fan")*ii;b.forEach((y,x)=>{let w=M+ii*x/b.length;y.tx=y.x=y.tx+Math.cos(w)*S,y.tz=y.z=y.tz+Math.sin(w)*S})}if(g.some(b=>!b.pinned)){let b=v.map(s),S=(y,x)=>b[y]+b[x]+1.4,M=2*b.reduce((y,x)=>Math.max(y,x),0)+1.4;for(let y=0;y<100;y++){if(y<80)for(let x of g)x.pinned||(x.x+=(x.tx-x.x)*.1,x.z+=(x.tz-x.z)*.1);xu(g,S,M)}}for(let b of g)r.set(b.id,{x:b.x,z:b.z});let _=i.filter(b=>!o.has(b.id));_.length>0&&Oy(_,{R:g.reduce((b,S)=>Math.max(b,Math.hypot(S.x,S.z)),n),rOf:s,linkedPlaced:b=>(t.intraNbrs.get(b)??[]).filter(S=>o.has(S)).map(S=>r.get(S)),out:r})}var Ef=-28,ky=30,zy=class{id=-1;after=0;x=0;y=0;width=0;value=0;heads=[-1,-1,-1,-1]};function Gy(i,e,t){let n=vl().strength(Ef).distanceMax(ky).theta(e),s=Hr(v=>v.rad);if(i.length<192)return{charge:n,collide:s};let r=[],a=new Int32Array(i.length),o=new Float64Array(i.length),l=new Float64Array(i.length),h=()=>(t()-.5)*1e-6,c=0;function p(v,g,f,_,b,S){let M=r[c]??=new zy;if(c++,M.width=_,a[v]===-1)return M.id=v,M.x=o[v],M.y=l[v],M.value=b?i[v].rad:Ef,M.after=c,!0;if(S>=48)return!1;M.id=-1;let y=_/2,x=M.heads;x[0]=x[1]=x[2]=x[3]=-1;for(let I=v;I>=0;){let L=+(o[I]>=g+y)+(l[I]>=f+y?2:0),P=a[I];a[I]=x[L],x[L]=I,I=P}let w=0,T=0,E=0;for(let I=0;I<4;I++){if(x[I]<0)continue;let L=c;if(!p(x[I],g+(I&1)*y,f+(I>>1)*y,y,b,S+1))return!1;let P=r[L];b?E=Math.max(E,P.value):(E-=P.value,w-=P.x*P.value,T-=P.y*P.value)}return M.x=b?g:w/E,M.y=b?f:T/E,M.value=b?E:-E,M.after=c,!0}function u(v){let g=1/0,f=1/0,_=-1/0,b=-1/0;for(let M=0;M<i.length;M++){let y=i[M];o[M]=v?y.x+y.vx:y.x,l[M]=v?y.y+y.vy:y.y,g=Math.min(g,o[M]),f=Math.min(f,l[M]),_=Math.max(_,o[M]),b=Math.max(b,l[M]),a[M]=M-1}g=Math.floor(g),f=Math.floor(f);let S=1;for(;g+S<=_||f+S<=b;)S*=2;return c=0,p(i.length-1,g,f,S,v,0)}function d(v){if(!u(!1))return n.initialize(i,t),n(v);for(let g of i)for(let f=0;f<c;){let _=r[f],b=_.x-g.x,S=_.y-g.y,M=b*b+S*S,y=_.width*_.width/(e*e)<M;if(!y&&_.id===-1)f++;else if(f=_.after,!(M>=900||_.id===g.index))if(b===0&&(b=h(),M+=b*b),S===0&&(S=h(),M+=S*S),M<1&&(M=Math.sqrt(M)),y)g.vx+=b*_.value*v/M,g.vy+=S*_.value*v/M;else{let x=_.value*v/M;g.vx+=b*x,g.vy+=S*x}}}function m(v){if(!u(!0))return s.initialize(i,t),s(v);for(let g=0;g<i.length;g++){let f=i[g],_=f.x+f.vx,b=f.y+f.vy;for(let S=0;S<c;){let M=r[S++],y=f.rad+M.value;if(M.id===-1){(M.x>_+y||M.x+M.width<_-y||M.y>b+y||M.y+M.width<b-y)&&(S=M.after);continue}if(M.id<=g)continue;let x=i[M.id],w=_-x.x-x.vx,T=b-x.y-x.vy,E=w*w+T*T;if(E>=y*y)continue;w===0&&(w=h(),E+=w*w),T===0&&(T=h(),E+=T*T);let I=Math.sqrt(E),L=(y-I)/I,P=x.rad*x.rad,U=P/(f.rad*f.rad+P);f.vx+=w*L*U,f.vy+=T*L*U,x.vx-=w*L*(1-U),x.vy-=T*L*(1-U)}}}return{charge:d,collide:m}}function Cf(i,e,t){let{R:n,groupIndex:s,sectors:r,deg:a,intraNbrs:o}=t;if(i.length===0)return;let l=new Map;for(let T of i){let E=T.group===void 0?void 0:s.get(T.group);E!==void 0&&l.set(T.id,E)}for(let T=0;T<i.length;T++){let E=!1;for(let I of i){if(l.has(I.id))continue;let L=new Map;for(let z of o.get(I.id)??[]){let H=l.get(z);if(H===void 0)continue;let N=L.get(H)??{c:0,best:0};N.c++,N.best=Math.max(N.best,a(z)),L.set(H,N)}let P=-1,U={c:0,best:-1};for(let[z,H]of[...L].sort((N,D)=>N[0]-D[0]))(H.c>U.c||H.c===U.c&&H.best>U.best)&&(P=z,U=H);P>=0&&(l.set(I.id,P),E=!0)}if(!E)break}let h=i.filter(T=>!l.has(T.id)),c=new Map(h.map((T,E)=>[T.id,E])),p=1;for(let T of i)p=Math.max(p,a(T.id));let u=15*Math.max(1,Math.sqrt(i.length/110)),d=u/n,m=i.map(T=>{let E=a(T.id)/p,I=u*(.42+.48*(1-E)),L=l.get(T.id),P,U=NaN,z=0;L===void 0?P=-Math.PI/2+ii*c.get(T.id)/h.length:(U=r[L].angle,z=r[L].span/2*.9,P=U);let H=Math.cos(P)*I,N=Math.sin(P)*I,D=L===void 0?0:(Xs(T.id+"#a")-.5)*1.6*z,F=I*(.85+.3*Xs(T.id+"#r"));return{id:T.id,ax:H,ay:N,sector:U,half:z,rad:t.rWorld(T)*d+1.4,x:Math.cos(P+D)*F,y:Math.sin(P+D)*F}}),v=new Map(m.map(T=>[T.id,l.get(T.id)])),g=e.map(([T,E])=>({source:T,target:E,cross:v.get(T)===void 0||v.get(T)!==v.get(E)})),f=T=>{let E=u;for(let L of m)E=Math.max(E,Math.hypot(L.x,L.y));let I=.2*E;for(let L of m){let P=L.x,U=L.y,z=Math.hypot(P,U);if(z<I){let F=z>1e-9?P/z:Math.cos(Number.isNaN(L.sector)?0:L.sector),B=z>1e-9?U/z:Math.sin(Number.isNaN(L.sector)?0:L.sector),re=(I-z)*2*T;L.vx+=F*re,L.vy+=B*re}if(Number.isNaN(L.sector)||z<1e-9)continue;let H=ln(Math.atan2(U,P)-L.sector),N=Math.abs(H)-L.half;if(N<=0)continue;let D=-Math.sign(H)*N*z*.5*T;L.vx+=-U/z*D,L.vy+=P/z*D}},_=i.length>600?Math.max(90,Math.round(24e4/i.length)):400,b=i.length>600?1.2:.9,S=Wr(m).stop(),{charge:M,collide:y}=Gy(m,b,S.randomSource());S.alphaDecay(gu(_)).force("link",xl(g).id(T=>T.id).distance(T=>T.cross?7:5).strength(T=>T.cross?.2:.5)).force("charge",M).force("collide",y).force("ax",Xr(T=>T.ax).strength(.12)).force("ay",qr(T=>T.ay).strength(.12)).force("sector",f),S.tick(_);let x=0;for(let T of m)x=Math.max(x,Math.hypot(T.x,T.y));let w=x>1e-9?n/x:1;for(let T of m)t.out.set(T.id,{x:T.x*w,z:T.y*w})}function $n(i,e={}){let t=e.radius??26,n=i.layers,s=new Map(i.groups.map((D,F)=>[D.id,F])),r=new Map,a=new Map,o=n.map(D=>D.nodes.filter(F=>F.parent===void 0));o.forEach((D,F)=>D.forEach(B=>{r.has(B.id)||(r.set(B.id,F),a.set(B.id,B))}));let l=new Map,h=new Map,c=new Map,p=D=>l.set(D,(l.get(D)??0)+1),u=(D,F,B)=>{let re=D.get(F);re?re.push(B):D.set(F,[B])},d=n.map(()=>[]);n.forEach((D,F)=>{for(let B of D.edges??[])B.source!==B.target&&r.get(B.source)===F&&r.get(B.target)===F&&(d[F].push([B.source,B.target]),p(B.source),p(B.target),u(h,B.source,B.target),u(h,B.target,B.source))});for(let D of i.links)D.source!==D.target&&r.has(D.source)&&r.has(D.target)&&(p(D.source),p(D.target),u(c,D.source,D.target),u(c,D.target,D.source));let m=D=>l.get(D)??0,v=D=>.28+.05*Math.min(m(D.id),10),g=n.map(()=>n.map(()=>0));for(let D of i.links){let F=r.get(D.source),B=r.get(D.target);F!==void 0&&B!==void 0&&F!==B&&(g[F][B]++,g[B][F]++)}let f=e.anchor===void 0?-1:n.findIndex(D=>D.id===e.anchor);if(f<0){let D=-1;n.forEach((F,B)=>{let re=g[B].reduce((j,ae)=>j+ae,0);re>D&&(D=re,f=B)})}let _=f>=0?o[f].filter(D=>r.get(D.id)===f):[],b=i.groups.map(()=>0);for(let D of _){let F=D.group===void 0?void 0:s.get(D.group);F!==void 0&&b[F]++}let S=f>=0?n[f].grouping:void 0,M=b.map((D,F)=>S===void 0||i.groups[F].grouping===void 0||i.groups[F].grouping===S?Math.max(D,1.5):0),y=M.reduce((D,F)=>D+F,0)||1,x=[];{let D=-Math.PI/2;for(let F of M){let B=F/y*ii;x.push({angle:ln(D+B/2),span:B}),D+=B}}let w=new Map,T=[],E=new Map,I=new Map;f>=0&&Cf(_,d[f],{R:t,groupIndex:s,sectors:x,deg:m,intraNbrs:h,rWorld:v,out:w});let L=i.groups.map((D,F)=>{let B=_.filter(X=>X.group===D.id).map(X=>w.get(X.id)),re=x[F],j=jl(B)??{x:Math.cos(re.angle)*.5*t,z:Math.sin(re.angle)*.5*t},ae=0;for(let X of B)ae=Math.max(ae,Math.hypot(X.x-j.x,X.z-j.z));return{index:F,id:D.id,angle:re.angle,span:re.span,centroid:[j.x,j.z],spread:ae}}),P=f>=0?f:0,U=[];{let D=f>=0?[f]:[],F=n.map((B,re)=>re).filter(B=>B!==f);for(;F.length>0;){let B=j=>D.reduce((ae,X)=>ae+g[j][X],0);F.sort((j,ae)=>B(ae)-B(j)||Math.abs(j-P)-Math.abs(ae-P)||j-ae);let re=F.shift();U.push(re),D.push(re)}}for(let D of U){let F=o[D].filter(j=>r.get(j.id)===D),B=new Set(F.map(j=>j.id)),re=[];i.links.forEach((j,ae)=>{let X=B.has(j.target)?j.source:B.has(j.source)?j.target:null;if(X===null||j.source===j.target)return;let W=X===j.source?j.target:j.source,V=r.get(X);if(V===void 0||V===D||!w.has(X))return;let Q=typeof j.weight=="number"&&Number.isFinite(j.weight)&&j.weight>0?j.weight:1;re.push({index:ae,id:j.id,anchor:X,aligned:W,weight:Q,primary:!!j.primary})}),re.length>0?By(F,re,{R:t,li:D,rOf:v,intraNbrs:h,out:w,blocks:T,blocksOf:E,layerOf:j=>r.get(j)??-1,linkClass:I}):Cf(F,d[D],{R:t,groupIndex:s,sectors:x,deg:m,intraNbrs:h,rWorld:v,out:w})}let z=new Map,H=[];n.forEach((D,F)=>{let B=o[F].filter(ae=>r.get(ae.id)===F),re=Ql(B,m),j=0;for(let ae of B){let X=w.get(ae.id)??{x:0,z:0},W=v(ae);j=Math.max(j,Math.hypot(X.x,X.z)+W);let V=ae.group===void 0?void 0:s.get(ae.group);z.set(ae.id,{id:ae.id,layer:F,x:X.x,z:X.z,r:W,group:V??-1,depth:0,degree:m(ae.id),importance:re.get(ae.id),blocks:E.get(ae.id)??[]})}H.push(Math.max(j+2.5,.45*t,8))});let N={nodes:z,radii:H,groups:L,anchor:f,blocks:T,linkClass:I};return n.some(D=>D.nodes.some(F=>F.parent!==void 0))?da(N,i):N}function Sc(i,e,t){if(t.size===0)return[];let n=i.map(()=>[]);for(let[o,l]of e){let h=i[o],c=i[l];h!==void 0&&c!==void 0&&h!==c&&(h<c?n[o].push(l):n[l].push(o))}let s=new Map,r=o=>{let l=s.get(o);if(l)return l;let h=new Map;s.set(o,h);for(let c of n[o])if(t.has(i[c]))for(let[p,u]of r(c))h.set(p,(h.get(p)??0)+u);else h.set(c,(h.get(c)??0)+1);return h},a=[];for(let o=0;o<i.length;o++){if(t.has(i[o]))continue;let l=new Map;for(let h of n[o])if(t.has(i[h]))for(let[c,p]of r(h))l.set(c,(l.get(c)??0)+p);for(let[h,c]of[...l].sort((p,u)=>p[0]-u[0]))a.push({s:o,t:h,weight:c})}return a}var Rf=.5,Vy=.72,Hy=.24,Lf=.5,Wy=.8,Xy=.25,qy=1.45,Pf=.85,Yy=.5;function Nf(i,e=.56){return i<=0?1:Math.max(Hy,e*Vy**(i-1))}function Df(i){return i<=0?1:Math.max(Xy,Lf*Wy**(i-1))}function wc(i){let e=i.radii.length,t=i.secondaryScale??.56,n=i.spread??1,s=i.radii.map((v,g)=>Math.min(1,Math.max(0,i.mix[g]??0))),r=s.reduce((v,g)=>v+g,0),a=[],o=[],l=0;for(let v=0;v<e;v++)l+=s[v]*i.radii[v];r>0&&(l/=r);for(let v=0;v<e;v++){let g=i.radii[v];if(r<=0||g<=0){a.push(1),o.push(1);continue}let f=0,_=0,b=0;for(let x=0;x<e;x++)x===v||s[x]<=0||(f+=s[x],_+=s[x]*Nf(Math.abs(v-x),t),b+=s[x]*Df(Math.abs(v-x)));let S=f>0?_/f:t,M=f>0?b/f:Lf,y=Math.min(g,l*S);a.push((y+(g-y)*s[v])/g),o.push(M+(1-M)*s[v])}let h=o.map(v=>(1-v)/.5),c=i.radii.map((v,g)=>v*a[g]),p=0;for(let v=0;v+1<e;v++)p+=c[v]+c[v+1];let u=Pf;if(e>=2&&p>0){let v=2*Math.max(...c)/(qy*Math.sin(Rf))-c[0]-c[e-1];u=Math.min(Pf,Math.max(Yy,v/p))}let d=Array(e).fill(0);for(let v=1;v<e;v++)d[v]=d[v-1]-u*Math.tan(Rf)*(c[v-1]+c[v])*n;let m=e>0?(d[0]+d[e-1])/2:0;return{scales:a,levels:o,sides:h,heights:d.map(v=>v-m),tightness:u}}var $y=["primary","inner","outer"],Zy=["one-one","one-many","many-one","many-many"],Ri=i=>typeof i=="number"&&Number.isFinite(i),Mc=i=>Ri(i)&&i>0,bc=i=>Number.isSafeInteger(i)&&i>=0,Ns=(i,e)=>bc(i)&&i<e,If=i=>Array.isArray(i)&&i.length===2&&Ri(i[0])&&Ri(i[1]);function Jy(i){let{nodes:e,radii:t,anchor:n,groups:s,blocks:r,linkClass:a}=i;if(!(e instanceof Map)||!(a instanceof Map)||!Array.isArray(t)||!Array.isArray(s)||!Array.isArray(r)||(t.length?!Ns(n,t.length):n!==-1))return!1;for(let o of t)if(!Mc(o))return!1;for(let[o,l]of e){if(typeof o!="string"||!l||l.id!==o||!Ns(l.layer,t.length)||!Ri(l.x)||!Ri(l.z)||!Mc(l.r)||!bc(l.depth)||!bc(l.degree)||!Ri(l.importance)||l.importance<0||l.importance>1||l.group!==-1&&!Ns(l.group,s.length)||!Array.isArray(l.blocks))return!1;for(let h of l.blocks)if(!Ns(h,r.length))return!1}for(let[o,l]of s.entries())if(!l||l.index!==o||typeof l.id!="string"||!If(l.centroid)||!Ri(l.angle)||!Ri(l.span)||l.span<0||!Ri(l.spread)||l.spread<0)return!1;for(let[o,l]of r.entries()){if(!l||l.index!==o||!Zy.includes(l.type)||!If(l.center)||!Ns(l.anchorLayer,t.length)||!Ns(l.alignedLayer,t.length)||l.anchorLayer===l.alignedLayer||!Array.isArray(l.anchors)||!l.anchors.length||!Array.isArray(l.aligned)||!l.aligned.length||e.get(l.anchors[0])?.layer!==l.anchorLayer)return!1;for(let h of l.anchors)if(!e.has(h)||e.get(h).layer===l.alignedLayer)return!1;for(let h of l.aligned)if(e.get(h)?.layer!==l.alignedLayer)return!1}for(let[o,l]of a)if(typeof o!="string"||!$y.includes(l))return!1;return!0}function Tc(i,e,t,n,s){let r=[],a=e?.nodes instanceof Map?e.nodes:null;i.layers.forEach((h,c)=>{for(let p of h.nodes){let u=a?.get(p.id);u&&u.id===p.id&&u.layer===c&&Ri(u.x)&&Ri(u.z)&&Mc(u.r)||r.push(p.id)}});let o=s===void 0?-1:i.layers.findIndex(h=>h.id===s);if(r.length===0&&e&&Jy(e)&&e.radii.length===i.layers.length&&(o<0||e.anchor===o)&&e.groups.every((h,c)=>i.groups[c]?.id===h.id))return null;let l=r.length||n?.["issue.layout-incomplete"]?"issue.layout-incomplete":"issue.layout-invalid";return{level:"warning",code:"layout-incomplete",message:di(t,l,{count:r.length,node:r[0]??"-"},n),...r[0]===void 0?{}:{id:r[0]}}}var yl={relation:{shape:"octa"},table:{shape:"tablet",mono:!0,childNoun:{en:"fields","zh-CN":"\u5B57\u6BB5"}},field:{shape:"tablet",mono:!0},metric:{shape:"prism"},document:{shape:"page"}},Ac=(i,e)=>`${i}/${e}`;function Ec(i){return i.level==="error"&&i.id===void 0}function Ff(i){return i.id??`${i.source}|${i.type??""}|${i.target}`}var Yr=i=>i!==void 0&&!Yl(i);function _l(i,e){return la(i,e)??void 0}function Uf(i){let e=t=>typeof t=="object"&&!!t;return i.layers.some(t=>e(t.name))||i.nodes.some(t=>e(t.label))||i.relations.some(t=>e(t.label))||(i.groupings??[]).some(t=>e(t.name)||t.groups.some(n=>e(n.name)))}var nn=i=>!!i&&typeof i=="object"&&!Array.isArray(i);function Ky(i){if(i.title!==void 0&&typeof i.title!="string")return"title";if(!Array.isArray(i.layers))return"layers";if(!Array.isArray(i.nodes))return"nodes";if(!Array.isArray(i.relations))return"relations";if(i.groupings!==void 0&&!Array.isArray(i.groupings))return"groupings";for(let[e,t]of(i.groupings??[]).entries()){if(!nn(t))return`groupings[${e}]`;if(typeof t.id!="string")return`groupings[${e}].id`;if(!Array.isArray(t.groups))return`groupings[${e}].groups`;for(let[n,s]of t.groups.entries()){if(!nn(s))return`groupings[${e}].groups[${n}]`;if(typeof s.id!="string")return`groupings[${e}].groups[${n}].id`;if(s.color!==void 0&&typeof s.color!="string")return`groupings[${e}].groups[${n}].color`}}for(let[e,t]of i.layers.entries()){if(!nn(t))return`layers[${e}]`;if(typeof t.id!="string")return`layers[${e}].id`;if(t.grouping!==void 0&&typeof t.grouping!="string")return`layers[${e}].grouping`}for(let[e,t]of i.nodes.entries()){if(!nn(t))return`nodes[${e}]`;if(typeof t.id!="string")return`nodes[${e}].id`;if(typeof t.layer!="string")return`nodes[${e}].layer`;if(t.type!==void 0&&typeof t.type!="string")return`nodes[${e}].type`;if(t.parent!==void 0&&typeof t.parent!="string")return`nodes[${e}].parent`;if(t.groups!==void 0&&(!nn(t.groups)||Object.values(t.groups).some(n=>typeof n!="string")))return`nodes[${e}].groups`;if(t.importance!==void 0&&typeof t.importance!="number")return`nodes[${e}].importance`;if(t.weight!==void 0&&typeof t.weight!="number")return`nodes[${e}].weight`;if(t.attrs!==void 0&&!nn(t.attrs))return`nodes[${e}].attrs`}for(let[e,t]of i.relations.entries()){if(!nn(t))return`relations[${e}]`;if(typeof t.source!="string")return`relations[${e}].source`;if(typeof t.target!="string")return`relations[${e}].target`;if(t.id!==void 0&&typeof t.id!="string")return`relations[${e}].id`;if(t.type!==void 0&&typeof t.type!="string")return`relations[${e}].type`;if(t.primary!==void 0&&typeof t.primary!="boolean")return`relations[${e}].primary`;if(t.weight!==void 0&&typeof t.weight!="number")return`relations[${e}].weight`;if(t.attrs!==void 0&&!nn(t.attrs))return`relations[${e}].attrs`}return null}function jy(i,e={}){let t=e.locale??"en",n=[],s=(m,v,g)=>di(t,g??`issue.${m}`,v),r=(m,v,g,f)=>n.push({level:"error",code:m,message:s(m,v,f),id:g}),a=(m,v,g,f)=>n.push({level:"warning",code:m,message:s(m,v,f),id:g});if(!nn(i))return r("invalid-shape",{path:"$"}),n;if(i.version!==2){let m=i.version;r("version",{got:typeof m=="object"&&m?Array.isArray(m)?"array":"object":String(m)})}let o=Ky(i);if(o)return r("invalid-shape",{path:o}),n;let l=i,h=new Map;for(let m of l.groupings??[]){if(h.has(m.id)){a("duplicate-grouping",{grouping:m.id},m.id);continue}Yr(m.name)&&a("bad-label",{item:m.id},m.id);let v=new Set;for(let g of m.groups)v.has(g.id)?a("duplicate-group",{grouping:m.id,group:g.id},g.id):Yr(g.name)&&a("bad-label",{item:g.id},g.id),v.add(g.id);h.set(m.id,v)}let c=new Set;for(let m of l.layers)c.has(m.id)?r("duplicate-layer",{layer:m.id},m.id):(m.grouping!==void 0&&!h.has(m.grouping)&&a("unknown-grouping",{layer:m.id,grouping:m.grouping},m.id),Yr(m.name)&&a("bad-label",{item:m.id},m.id),c.add(m.id));let p=new Map,u=[];for(let m of l.nodes)if(p.has(m.id))r("duplicate-node",{node:m.id},m.id);else if(!c.has(m.layer))r("unknown-layer",{node:m.id,layer:m.layer},m.id);else{p.set(m.id,{layer:m.layer,parent:m.parent}),Yr(m.label)&&a("bad-label",{item:m.id},m.id);for(let[v,g]of Object.entries(m.groups??{}))h.get(v)?.has(g)||a("unknown-group",{node:m.id,grouping:v,group:g},m.id);typeof m.importance=="number"?m.importance>=0&&m.importance<=1||a("bad-importance",{node:m.id},m.id):typeof m.weight=="number"&&!(m.weight>=0&&m.weight<=1)&&a("bad-weight",{node:m.id},m.id,"issue.bad-node-weight"),m.weight!==void 0&&u.push(m.id)}u.length>0&&a("deprecated-weight",{node:u[0],count:u.length},u[0]);for(let[m,v]of p){if(v.parent===void 0)continue;let g=p.get(v.parent);if(!g)r("unknown-parent",{node:m,parent:v.parent},m);else if(g.layer!==v.layer)r("parent-layer",{node:m,parent:v.parent},m);else{let f=new Set([m]),_=v.parent;for(;_!==void 0&&!f.has(_);)f.add(_),_=p.get(_)?.parent;_===m&&r("parent-cycle",{node:m},m)}}let d=new Set;for(let m of l.relations){let v=Ff(m);!p.has(m.source)||!p.has(m.target)?r("dangling-relation",{relation:v,node:p.has(m.source)?m.target:m.source},v):d.has(v)?m.id===void 0?a("duplicate-relation",{relation:v},v,"issue.duplicate-relation-implicit"):r("duplicate-relation",{relation:v},v):(d.add(v),Yr(m.label)&&a("bad-label",{item:v},v),m.source===m.target&&a("self-relation",{relation:v},v),m.weight!==void 0&&!(Number.isFinite(m.weight)&&m.weight>0)&&a("bad-weight",{relation:v},v,"issue.bad-relation-weight"))}return n}function Ds(i,e={}){let t=jy(i,{locale:e.locale});if(t.some(Ec))return{data:{groups:[],layers:[],nodes:[],relations:[]},issues:t};let n=new Set(t.filter(_=>_.level==="error"&&_.id!==void 0).map(_=>`${_.code}:${_.id}`)),s={...yl,...e.nodeStyles},r=e.palette??fi.palette,a=e.locale,o=[],l=new Set,h=new Set;for(let _ of i.groupings??[])if(!h.has(_.id)){h.add(_.id);for(let b of _.groups){let S=Ac(_.id,b.id);l.has(S)||(l.add(S),o.push({id:S,name:_l(b.name,a)??b.id,color:b.color??r[o.length%r.length],grouping:_.id}))}}let c=i.groupings?.[0]?.id,p=[],u=new Map;for(let _ of i.layers){if(u.has(_.id))continue;u.set(_.id,p.length);let b=_.grouping!==void 0&&h.has(_.grouping)?_.grouping:c,S=_l(_.name,a)??_.id;p.push(b===void 0?{id:_.id,name:S}:{id:_.id,name:S,grouping:b})}let d=[],m=new Set;for(let _ of i.nodes){if(m.has(_.id))continue;let b=u.get(_.layer);if(b===void 0)continue;m.add(_.id);let S=p[b].grouping,M=S!==void 0&&_.groups!==void 0&&Object.hasOwn(_.groups,S)?_.groups[S]:void 0,y=S!==void 0&&M!==void 0?Ac(S,M):void 0,x=_.type!==void 0&&Object.hasOwn(s,_.type)?s[_.type]:void 0,w={id:_.id,layer:b,label:_l(_.label,a)??_.id};y!==void 0&&l.has(y)&&(w.group=y);let T;for(let[I,L]of Object.entries(_.groups??{})){let P=Ac(I,L);typeof L=="string"&&l.has(P)&&((T??=Object.create(null))[I]=P)}T&&(w.groups=T),_.type!==void 0&&(w.type=_.type),x?.shape!==void 0&&(w.shape=x.shape),x?.mono!==void 0&&(w.mono=x.mono),_.parent===void 0||n.has(`unknown-parent:${_.id}`)||n.has(`parent-layer:${_.id}`)||n.has(`parent-cycle:${_.id}`)||(w.parent=_.parent);let E=typeof _.importance=="number"&&Number.isFinite(_.importance)?_.importance:typeof _.weight=="number"&&Number.isFinite(_.weight)?_.weight:void 0;E!==void 0&&(w.importance=E,w.weight=E),_.attrs&&(w.attrs=_.attrs),d.push(w)}let v=[],g=new Set;for(let _ of i.relations){let b=Ff(_);if(!m.has(_.source)||!m.has(_.target)||g.has(b))continue;g.add(b);let S={id:b,source:_.source,target:_.target,weight:_.weight!==void 0&&Number.isFinite(_.weight)&&_.weight>0?_.weight:1};_.type!==void 0&&(S.type=_.type);let M=_l(_.label,a);M!==void 0&&(S.label=M),_.primary&&(S.primary=!0),_.attrs&&(S.attrs=_.attrs),v.push(S)}let f={groups:o,layers:p,nodes:d,relations:v};return i.title!==void 0&&(f.title=i.title),{data:f,issues:t}}function Cc(i,e,t=40){let n=e instanceof Set?e:new Set(e),s=new Set;if(n.size===0||!(t<1/0))return s;let r=new Map;for(let o of i)for(let l of o.nodes){if(l.parent===void 0||!n.has(l.parent))continue;let h=r.get(l.parent);h?h.add(l.id):r.set(l.parent,new Set([l.id]))}if(![...r.values()].some(o=>o.size>t))return s;let a=new Set;for(let o of i){let l=new Map(o.nodes.map(c=>[c.id,c])),h=c=>{for(let p=c;p!==void 0&&!a.has(p);p=l.get(p)?.parent)a.add(p)};for(let c of o.relations)h(c.source),h(c.target)}for(let o of r.values()){if(o.size<=t)continue;let l=Math.max(0,t-[...o].filter(h=>a.has(h)).length);for(let h of o)a.has(h)||(l>0?l--:s.add(h))}return s}function $r(i,e=[],t={}){let n=e instanceof Set?e:new Set(e),s=new Map(i.nodes.map(g=>[g.id,g])),r=t.fold??Cc([i],n,t.childLimit??40),a=new Map;for(let g of i.nodes)g.parent!==void 0&&n.has(g.parent)&&r.has(g.id)&&a.set(g.parent,(a.get(g.parent)??0)+1);let o=new Map,l=g=>{let f=o.get(g);if(f!==void 0)return f;let _=s.get(g),b=g;if(_.parent!==void 0){let S=l(_.parent);b=S===_.parent&&n.has(_.parent)&&!r.has(g)?g:S}return o.set(g,b),b},h=i.layers.map(g=>({...g,nodes:[],edges:[]})),c=Object.create(null),p=new Map;for(let g of i.nodes){let f=l(g.id);if(f!==g.id){c[g.id]=f;continue}let{layer:_,parent:b,...S}=g,M=S;b!==void 0&&(M.parent=b);let y=a.get(g.id);y!==void 0&&(M.more=y),h[_].nodes.push(M),p.set(g.id,M)}for(let g of i.nodes){let f=c[g.id];if(f===void 0)continue;let _=p.get(f);(_.folds??=[]).push(g.id)}let u=[],d=p.size<s.size,m=new Map;for(let g of i.relations){let f=l(g.source),_=l(g.target);if(f===_)continue;let b=s.get(f).layer,S=s.get(_).layer,M=f!==g.source||_!==g.target,y=d?`${f}|${g.type??""}|${_}`:void 0,x=b===S?(g.label??g.type)||void 0:g.label,w=y!==void 0&&(M||g.id===y);if(w){let E=m.get(y);if(E&&E.source===f&&E.target===_&&(E.type??"")===(g.type??"")){E.weight=(E.weight??1)+g.weight,(E.members??=[E.id]).push(g.id),delete E.attrs,g.primary&&b!==S&&(E.primary=!0),M||(x===void 0?delete E.label:E.label=x);continue}}let T={id:w?y:g.id,source:f,target:_,weight:g.weight};g.type!==void 0&&(T.type=g.type),x!==void 0&&(T.label=x),M?T.members=[g.id]:g.attrs&&(T.attrs=g.attrs),b===S?h[b].edges.push(T):(g.primary&&(T.primary=!0),u.push(T)),w&&m.set(y,T)}let v={groups:i.groups,layers:h,links:u,folded:c};return i.title!==void 0&&(v.title=i.title),v}var Qy=40,eM=8,tM=["auto","always","hover"],Ml=i=>tM.includes(i)?i:void 0,iM=i=>{let e=Math.imul(i^2654435769,2246822507);return e^=e>>>13,e=Math.imul(e,3266489909),((e^e>>>16)>>>0)/4294967296};function nM(){return{text:"",color:"#ffffff",alpha:0,size:12,weight:400,strike:!1,priority:0}}function sM(){return{visible:!0,x:0,z:0,layer:0,lift:0,scale:1,color:"#ffffff",intensity:1,alpha:1,ghost:!1,ring:null,halo:null,pulse:0,label:nM(),label2:null,badge:null,step:0}}function Of(){return{visible:!0,a:{x:0,z:0,layer:0,lift:0},b:{x:0,z:0,layer:0,lift:0},arc:0,colorA:"#ffffff",colorB:"#ffffff",alpha:0,width:1,dash:!1,progress:1,fromTarget:!1,flow:0,phase:0,intensity:1}}var Rc=class{m;rest;looks;halos;rings;nodeK;edgeK;counts;arcCap;longFade;longLen;crossK;lit;inFocus;none;theme;constructor(i,e={}){this.m=i;let{base:t}=i,n=this.theme=i.theme;this.counts=i.data.layers.map((o,l)=>t.nodes.filter(h=>h.layer===l).length),this.lit=new Uint8Array(t.nodes.length),this.inFocus=new Uint8Array(t.nodes.length),this.none=new Int32Array(t.nodes.length);let s=i.data.layers.map((o,l)=>t.edges.filter(h=>h.kind!=="cross"&&t.nodes[h.s].layer===l).length),r=Math.max(30,...i.layout.radii);this.arcCap=14*(r/30)**.6,this.longFade=Math.min(1,Math.max(0,(t.edges.length-200)/800)),this.longLen=.22*r,this.crossK=Math.min(1,Math.max(.15,Math.sqrt(90/Math.max(t.edges.filter(o=>o.kind==="cross").length,1)))),this.nodeK=this.counts.map(o=>Math.min(1,Math.max(.12,Math.sqrt(50/Math.max(o,1))))),this.edgeK=s.map(o=>Math.min(1,Math.max(.1,Math.sqrt(70/Math.max(o,1)))));let a=this.ranks();this.rest=t.nodes.map((o,l)=>{let h=xf(i,l),c=this.restOf(l,a[l],this.labelMode(l,e));n.scheme==="light"&&(c.labelSize+=1,c.labelWeight=500);let p=o.group>=0?i.groupColors[o.group]:h,u=this.nodeK[o.layer],d=o.mag<=1?1:o.mag===2?Math.max(.7,u**.25):Math.max(.42,Math.sqrt(u));return{...c,alpha:d,color:h,edge:qn(n.line,h,n.lineTint),map:qn(n.line,h,.55),glow:qn(p,h,.25),ringColor:qn(h,n.highlight,.4),litColor:qn(h,n.highlight,.18)}}),this.halos=t.nodes.map(o=>({color:"#ffffff",alpha:0,size:n.haloSize[o.mag]})),this.rings=t.nodes.map(()=>({color:n.accent,alpha:0})),this.looks={nodes:t.nodes.map(()=>sM()),edges:t.edges.map(()=>Of()),extra:{bridges:[],path:[],marks:[]},groups:i.data.groups.map(()=>0),neutral:0,layers:i.data.layers.map(()=>1),ripples:[]}}ranks(){let{layout:i,base:e}=this.m,t=e.nodes.map(()=>-1),n=new Map;e.nodes.forEach((r,a)=>{if(i.nodes.get(r.id).depth>0)return;let o=n.get(r.layer);o?o.push(a):n.set(r.layer,[a])});let s=r=>i.nodes.get(e.nodes[r].id).importance;for(let r of n.values())r.sort((a,o)=>s(o)-s(a)),r.forEach((a,o)=>t[a]=o>0&&s(r[o-1])===s(a)?t[r[o-1]]:o);return t}labelMode(i,e){let t=this.m.specs[i],n=this.m.data.layers[this.m.base.nodes[i].layer].id;return Ml(e.nodes?.[t.id])??(t.type===void 0?void 0:Ml(e.types?.[t.type]))??Ml(e.layers?.[n])??Ml(e.mode)??"auto"}restOf(i,e,t){let{layout:n,base:s}=this.m,r=this.theme,a=s.nodes[i],o=n.nodes.get(a.id),l=o.importance,h=r.magnitude[a.mag],c=d=>t==="auto"?d:t==="always",p=+(t==="always");if(o.depth>0)return{intensity:h,labelSize:11,labelWeight:400,labelColor:r.label.secondary,priority:.5+l*.1+p,showLabel:c(!0),mode:t,major:!1};let u=a.mag<=1||e<eM;return a.mag<=1?{intensity:h,labelSize:a.mag===0?15:14,labelWeight:400,labelColor:r.label.primary,priority:.9+l*.05+p,showLabel:c(!0),mode:t,major:u}:a.mag===2?{intensity:h,labelSize:13,labelWeight:400,labelColor:r.label.primary,priority:.55+l*.2+p,showLabel:c(!0),mode:t,major:u}:{intensity:h,labelSize:12.5,labelWeight:400,labelColor:r.label.secondary,priority:.3+l*.2+p,showLabel:c(e<Qy),mode:t,major:u}}resolve(i){let{m:e,looks:t}=this,{base:n,layout:s}=e,r=this.theme,a=t,o=i.spot?void 0:i.scope,l=o?.overlay,h=o?.picking!==void 0,c=o?.plane,p=c?Math.min(1,.5+c.size/16):1;a.flat=!!c;let u=h?-1:!o&&i.hover>=0?i.hover:i.selected,d=this.lit;d.fill(0);let m=this.inFocus;if(m.fill(0),o)for(let M=0;M<n.nodes.length;M++)h?d[M]=Math.max(0,o.rank[M]):o.rank[M]&&(d[M]=M===u||M===i.hover?2:1);else if(u>=0){d[u]=2;for(let y of e.adj[u])d[y]=Math.max(d[y],1);for(let y of i.bridges??[])y.s===u?d[y.t]=Math.max(d[y.t],1):y.t===u&&(d[y.s]=Math.max(d[y.s],1));let M=e.blocksOf[u];if(M.length>0)for(let y=0;y<n.nodes.length;y++)e.blocksOf[y].some(x=>M.includes(x))&&(m[y]=1,d[y]===0&&(d[y]=1))}let v=!!i.spot||!!o?.path,g=i.spot?i.spot.rank:o?.path?o.rank:this.none;for(let M=0;M<a.groups.length;M++)a.groups[M]=0;if(u>=0){let M=n.nodes[u];M.group>=0&&(a.groups[M.group]=M.layer===s.anchor?.45:.3)}if(i.group>=0&&i.group<a.groups.length&&(a.groups[i.group]=1),v)for(let M=0;M<n.nodes.length;M++){let y=n.nodes[M].group;g[M]>0&&y>=0&&(a.groups[y]=Math.max(a.groups[y],.6))}for(let M=0;M<a.layers.length;M++){let y=i.stage?i.stage.levels[M]??1:1;a.layers[M]=c?1:i.focusLayer===null?y:i.focusLayer===M?1:.18}let f=Math.max(...a.layers,1e-6),_=M=>r.recede+(1-r.recede)*Math.min(1,a.layers[M]/f);a.neutral=0,a.ripples.length=0,a.ground=v||u>=0||o?.picking===!1?.55:1;for(let M=0;M<n.nodes.length;M++){let y=n.nodes[M],x=s.nodes.get(y.id),w=this.rest[M],T=a.nodes[M],E=l?.nodes.get(M);T.visible=!o||o.rank[M]>0||!!E||!!o.picking&&o.rank[M]===0;let I=c?.get(M);T.x=I?.[0]??x.x,T.z=I?.[1]??x.z,T.layer=y.layer,T.lift=0,T.scale=1,o&&(o.path||M===u||h&&d[M]===2)&&(T.scale+=Math.min(1.6,this.counts[y.layer]/800)),h&&d[M]===2&&(T.scale*=1.25),I&&(T.scale=p*(d[M]===2?1.15:.9)/Math.max(.01,y.r));let L=o?.colors&&d[M]>0;T.color=L?o.colors.get(M)??r.ungrouped:w.color,T.ghost=!1,T.pulse=0;let P=e.specs[M].more;T.badge=P?`+${P}`:null,T.label2=null,T.step=o?.path?g[M]:0;let U=w.intensity,z=g[M]>0||d[M]?1:w.alpha,H=r.haloAlpha[y.mag]*this.nodeK[y.layer],N=!c&&i.stage?i.stage.sides[y.layer]??0:0,D=w.showLabel||i.focusLayer===y.layer&&w.mode!=="hover"?1:0,F=w.priority,B=0,re=a.layers[y.layer];v?g[M]>0||E?(U=1.22,H=.26,D=1,F=g[M]?3-g[M]*.01:2,B=.85,T.color=E?l.color(E):w.litColor,E&&(U=1,g[M]||(B=.45))):(U*=.32,z*=.45,H*=.25,D=0):i.group>=0&&u<0?y.group===i.group?(U*=1.2,F+=1):(U*=.5,z*=.6,H*=.4,D*=.35):(u>=0||h&&d[M])&&(d[M]===2?(U=1.25,H=.3,B=.8,F=3,D=1):d[M]===1?(U=1,H=Math.max(H,.16),F+=1.5,o?.rank[M]===3&&(z*=.78,F-=.7),D=1):(U*=.42,z*=.55,H*=.35,D*=.3)),!c&&i.focusLayer!==null&&i.focusLayer!==y.layer?(U*=.45,z*=.4,H*=.2,D=0):re<1&&(U*=(.6+.4*re)*_(y.layer),H*=re),N>0&&!d[M]&&g[M]===0&&(z*=1-.2*Math.min(N,1),w.mode==="always"?D*=Math.max(.55,1-.3*N):D*=w.major?Math.max(0,1-.3*N-Math.max(0,N-1)*4):Math.max(0,1-N*2)),T.intensity=U,T.alpha=z;
 // ATP: preserve interaction highlights while mapping normal brightness to the venue.
 if(x.venueLight&&!d[M]&&!g[M]&&M!==i.hover&&M!==i.selected){
   T.intensity=U*x.venueLight.intensity/Math.max(w.intensity,.001)
   H*=x.venueLight.halo
 }
 // Dim only unconnected nodes at rest. Preserve hit testing and hover.
 if(x.restAlpha!=null&&!d[M]&&!g[M]&&M!==i.hover&&M!==i.selected&&!(i.group>=0&&y.group===i.group)){
   T.alpha*=x.restAlpha;H*=x.restAlpha;D*=Math.sqrt(x.restAlpha);F*=x.restAlpha
 }
 let j=this.halos[M];j.color=g[M]>0||E||L?T.color:w.glow,j.alpha=H,T.halo=H>.01?j:null;let ae=this.rings[M];ae.alpha=B,ae.color=E?T.color:g[M]>0||h?r.accent:w.ringColor,T.ring=B>0?ae:null;let X=T.label;X.text=T.step?`${T.step} \xB7 ${e.specs[M].label}`:e.specs[M].label,X.color=g[M]>0||d[M]===2?r.highlight:d[M]===1||E?r.label.primary:w.labelColor,X.alpha=D,X.size=w.labelSize-Math.round(Math.min(N,1)*3)/2,X.weight=g[M]>0||d[M]===2?600:w.labelWeight,X.priority=F,X.mono=y.mono,X.full=h?d[M]===2:g[M]>0||!!E||M===i.selected||u>=0&&d[M]>0,h&&M===i.hover&&(X.alpha=1,X.priority=4,X.full=!0)}for(let M=0;M<n.edges.length;M++){let y=n.edges[M],x=a.edges[M],w=a.nodes[y.s],T=a.nodes[y.t];bl(x.a,w),bl(x.b,T);let E=Math.hypot(w.x-T.x,w.z-T.z),I=l?.edges.get(M);x.visible=!!I||!o||((o.path??o.allowed)?.has(M)??(w.visible&&T.visible)),x.bend=I?l.bends.get(M):void 0,x.dash=!1,x.progress=1,x.fromTarget=!1,x.phase=iM(M);let L=h?d[y.s]===2||d[y.t]===2:u>=0&&(y.s===u||y.t===u);x.colorA=L?this.rest[y.s].color:y.kind==="cross"?this.rest[y.s].map:this.rest[y.s].edge,x.colorB=L?this.rest[y.t].color:y.kind==="cross"?this.rest[y.t].map:this.rest[y.t].edge;let P,U,z,H=0;if(y.kind==="cross"){x.arc=0;let F=e.edgeClass[M];F==="primary"?(P=.13*this.crossK,U=.5,z=1):F==="inner"?(P=.09*this.crossK,U=.5,z=1):F==="outer"?(P=.05*this.crossK,U=.5,z=1,x.dash=!0):(P=.006*this.crossK,U=1,z=.6)}else y.kind==="contain"?(x.arc=0,P=.3,U=.6,z=.8):(x.arc=Math.min(E*.3+.4,this.arcCap),P=.46*this.edgeK[n.nodes[y.s].layer],P*=1-this.longFade*(1-1/(1+(E/this.longLen)**2)),U=.9,z=1);let N=L;if(o&&(!o.picking||d[y.s]&&d[y.t])){if(o.colors&&(x.colorA=w.color,x.colorB=T.color),P=o.path?.94:N?.75:.48,U=o.path?1.8:N?1.2:.9,o.path&&(x.dash=!1,x.colorA=x.colorB=I?l.color(I):r.accent,I)){let F=o.path.has(M);U=(F?2.4:1.55)+(I.length>1?.55:0),P=F?1:.78}}else v?(P*=.22,H=0):u>=0?N?(P=y.kind==="cross"?.42:.55,z=1,U=y.kind==="cross"?.8:1.1,H=y.kind==="cross"?0:.5):y.kind==="cross"&&m[y.s]&&m[y.t]&&e.blocksOf[y.s].some(F=>e.blocksOf[y.t].includes(F)&&e.blocksOf[u].includes(F))?(P=.26,U=.7):(P*=.3,H=0):i.group>=0&&n.nodes[y.s].group!==i.group&&n.nodes[y.t].group!==i.group&&(P*=.25,H=0);let D=Math.min(a.layers[w.layer],a.layers[T.layer]);c?(x.arc=0,x.dash=y.kind==="cross"):i.focusLayer!==null&&(w.layer!==i.focusLayer||T.layer!==i.focusLayer)?(P*=.15,H=0):D<1&&(P*=y.kind==="cross"?1:D*Math.min(_(w.layer),_(T.layer))),x.alpha=P,x.width=U,x.intensity=z,x.flow=H}let b=o?[]:i.bridges??[],S=i.bridgeIn??1;for(let M=0;M<b.length;M++){let y=b[M],x=a.extra.bridges[M]??=Of(),w=a.nodes[y.s],T=a.nodes[y.t];bl(x.a,w),bl(x.b,T),x.visible=S>.01,x.arc=0,x.dash=!0,x.progress=1,x.fromTarget=!1,x.flow=0,x.phase=0,x.intensity=1;let E=u>=0&&(y.s===u||y.t===u);x.colorA=E?this.rest[y.s].color:this.rest[y.s].map,x.colorB=E?this.rest[y.t].color:this.rest[y.t].map;let I=Math.min(.42,.2+.07*y.weight)*this.crossK;v?I*=.22:u>=0&&(I=E?.5:I*.3),x.alpha=I*S,x.width=E?1:.7}return a.extra.bridges.length=b.length,a}};function bl(i,e){i.x=e.x,i.z=e.z,i.layer=e.layer,i.lift=e.lift}function Bf(i){let e=null;for(let t of i)e=t.spotlight?.()??e;return e}function kf(i,e,t,n,s=!0){let r=i();if(!r)return null;if(s)for(let a of e)a.paint?.(r,t);return n(r),r}function zf(i,e,t,n,s,r){let a=!1,o=0;for(let h=0;h<t.length;h++){let c=t[h];e[h]+=(c-e[h])*Math.min(1,r*6),Math.abs(c-e[h])<.004&&(e[h]=c),c===0&&(a=!0,o=Math.max(o,e[h]))}i.presence=e;let l=a?1-o:0;if(!a&&e.every(h=>h===1))return l;for(let h=0;h<s;h++){let c=e[n(h)]??1;if(c>=1)continue;let p=i.nodes[h];p.alpha*=c,c<.02&&(p.visible=!1)}for(let h of[i.edges,...Object.values(i.extra)])for(let c of h){let p=Math.min(e[c.a.layer]??1,e[c.b.layer]??1);p>=1||(c.alpha*=p,p<.02&&(c.visible=!1))}return l}var Fs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rM=new _n(-1,1,1,-1,0,1),Pc=class extends Gt{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},aM=new Pc,En=class{constructor(e){this._mesh=new wt(aM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Sl=class extends ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tn.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new En(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zr=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wl=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Tl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new St(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sl(Fs),this.copyPass.material.blending=Qi,this.timer=new xr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zr!==void 0&&(a instanceof Zr?n=!0:a instanceof wl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Al=class extends ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=tn.clone(Jr.uniforms),this.material=new bs({name:Jr.name,uniforms:this.uniforms,vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader}),this._fsQuad=new En(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===br?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var El=class extends ui{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Gf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Us=class i extends ui{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new St(r,a,{type:Rt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let p=new St(r,a,{type:Rt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new St(r,a,{type:Rt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Gf;this.highPassUniforms=tn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tn.clone(Fs.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:Fs.vertexShader,fragmentShader:Fs.fragmentShader,premultipliedAlpha:!0,blending:gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new Ji,this._fsQuad=new En(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,h=o+l;s.push((a*o+(a+1)*l)/h),r.push(h)}return new xt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Us.BlurDirectionX=new Ee(1,0);Us.BlurDirectionY=new Ee(0,1);var Vf={type:"change"},Lc={type:"start"},Wf={type:"end"},Cl=new zn,Hf=new ri,oM=Math.cos(70*jh.DEG2RAD),Lt=new Y,ti=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ic=1e-6,Rl=class extends vr{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yn.ROTATE,MIDDLE:yn.DOLLY,RIGHT:yn.PAN},this.touches={ONE:Mn.ROTATE,TWO:Mn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new ai,this._lastTargetPosition=new Y,this._quat=new ai().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ws,this._sphericalDelta=new ws,this._scale=1,this._panOffset=new Y,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new Y,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hM.bind(this),this._onPointerDown=lM.bind(this),this._onPointerUp=cM.bind(this),this._onContextMenu=xM.bind(this),this._onMouseWheel=fM.bind(this),this._onKeyDown=pM.bind(this),this._onTouchStart=mM.bind(this),this._onTouchMove=gM.bind(this),this._onMouseDown=uM.bind(this),this._onMouseMove=dM.bind(this),this._interceptControlDown=vM.bind(this),this._interceptControlUp=_M.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Vf),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ti:n>Math.PI&&(n-=ti),s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Lt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new Y(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Cl.origin.copy(this.object.position),Cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cl.direction))<oM?this.object.lookAt(this.target):(Hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cl.intersectPlane(Hf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ic||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ic||this._lastTargetPosition.distanceToSquared(this.target)>Ic?(this.dispatchEvent(Vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Lt.copy(s).sub(this.target);let r=Lt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function cM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wf),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function uM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=lt.DOLLY;break;case yn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}break;case yn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Lc)}function dM(i){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fM(i){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(i.preventDefault(),this.dispatchEvent(Lc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wf))}function pM(i){this.enabled!==!1&&this._handleKeyDown(i)}function mM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Mn.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(i),this.state=lt.TOUCH_ROTATE;break;case Mn.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(i),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case Mn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=lt.TOUCH_DOLLY_PAN;break;case Mn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Lc)}function gM(i){switch(this._trackPointer(i),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=lt.NONE}}function xM(i){this.enabled!==!1&&i.preventDefault()}function vM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _M(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var rS={},yM=Object.create,xp=Object.defineProperty,MM=Object.getOwnPropertyDescriptor,bM=Object.getOwnPropertyNames,SM=Object.getPrototypeOf,vp=Object.prototype.hasOwnProperty,wM=(i,e)=>()=>(e||(i((e={exports:{}}).exports,e,e.exports),i=null),e.exports),TM=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(var s=bM(e),r=0,a=s.length,o;r<a;r++)o=s[r],!vp.call(i,o)&&o!==t&&xp(i,o,{get:(l=>e[l]).bind(null,o),enumerable:!(n=MM(e,o))||n.enumerable});return i},AM=(i,e,t)=>(t=i==null?{}:yM(SM(i)),TM(e||!i||!i.__esModule||!vp.call(i,"default")?xp(t,"default",{value:i,enumerable:!0}):t,i)),EM=`
  varying vec2 vUv;
  uniform sampler2D colorTexture;
  uniform vec2 invSize;
  uniform vec2 direction;
  uniform float centerWeight;
  uniform float gaussianOffsets[KERNEL_PAIRS];
  uniform float gaussianWeights[KERNEL_PAIRS];
  uniform int uPairs;
  void main() {
    vec3 sum = texture2D(colorTexture, vUv).rgb * centerWeight;
    for (int i = 0; i < KERNEL_PAIRS; i++) {
      if (i >= uPairs) break;
      vec2 offset = direction * invSize * gaussianOffsets[i];
      sum += (texture2D(colorTexture, vUv + offset).rgb
            + texture2D(colorTexture, vUv - offset).rgb) * gaussianWeights[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }`;function CM(i){let e=i.separableBlurMaterials;if(!e?.length||!e.every(({defines:n,uniforms:s})=>{let r=n?.KERNEL_PAIRS;return typeof r=="number"&&Number.isInteger(r)&&r>0&&s.centerWeight&&s.invSize&&s.direction&&s.colorTexture&&s.gaussianOffsets?.value?.length===r&&s.gaussianWeights?.value?.length===r}))return;let t=Math.max(...e.map(n=>n.uniforms.gaussianWeights.value.length));for(let n of e){n.uniforms.uPairs={value:n.defines.KERNEL_PAIRS};for(let s of["gaussianOffsets","gaussianWeights"]){let r=new Float32Array(t);r.set(n.uniforms[s].value),n.uniforms[s].value=r}n.defines.KERNEL_PAIRS=t,n.fragmentShader=EM}}var RM=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Qr=38,_p=Math.tan(Qr*Math.PI/360);function PM(i,e,t){let n=Math.sin(t.elevation),s=Math.cos(t.elevation),r=_p*e.fitHeight,a=r*e.fitAspect*(1-t.padX),o=r*(1-t.padTop),l=r*(1-t.padBottom),h=Math.hypot(1/a,s),c=-1/0,p=-1/0,u=1/0;for(let{y:m,radius:v}of i)c=Math.max(c,m*n+v*h),p=Math.max(p,m*(s+o*n)+v*Math.abs(o*s-n)),u=Math.min(u,m*(s-l*n)-v*(l*s+n));c=Math.max(c,(p-u)/(o+l));let d=(p+u+(l-o)*c)/2;return{pos:[0,d*s+c*n,c*s-d*n],target:[0,d/s,0]}}var IM=class{camera;controls;from={pos:new Y,target:new Y,fov:Qr};to={pos:new Y,target:new Y,fov:Qr};t=1;duration=1.2;idleRotate=!0;fitAspect=1;fitHeight=1;idleSince=0;constructor(i){this.camera=new qt(Qr,1,.1,900),this.camera.position.set(0,34,70),this.controls=new Rl(this.camera,i),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.minDistance=8,this.controls.maxDistance=220,this.controls.maxPolarAngle=Math.PI*.495,this.controls.rotateSpeed=.6,this.controls.autoRotateSpeed=.28,this.controls.addEventListener("start",()=>{this.t=1,this.idleSince=performance.now()+260})}fly(i,e=1.2){let t=Math.hypot(i.pos[0]-i.target[0],i.pos[1]-i.target[1],i.pos[2]-i.target[2]);this.controls.maxDistance=Math.max(220,t*1.6),this.camera.far<t*3&&(this.camera.far=t*3,this.camera.updateProjectionMatrix()),this.from.pos.copy(this.camera.position),this.from.target.copy(this.controls.target),this.from.fov=this.camera.fov,this.to.pos.set(...i.pos),this.to.target.set(...i.target),this.to.fov=i.fov??Qr,this.t=0,this.duration=e,e<=0&&(this.t=1,this.camera.position.copy(this.to.pos),this.controls.target.copy(this.to.target),this.camera.fov=this.to.fov,this.camera.updateProjectionMatrix())}fit(i,e={}){if(!i.length)return;let t=new Y;for(let p of i)t.add(new Y(...p));t.divideScalar(i.length);let n=0;for(let p of i)n=Math.max(n,t.distanceTo(new Y(...p)));n=Math.max(n,5)*(e.margin??1.25);let s=2*Math.atan(_p*this.fitHeight),r=Math.max(this.fitAspect,.3),a=2*Math.atan(Math.tan(s/2)*r),o=n/Math.sin(Math.min(s,a)/2),l=e.elevation??.62,h=e.azimuth??Math.atan2(this.camera.position.x-this.controls.target.x,this.camera.position.z-this.controls.target.z),c=[t.x+Math.sin(h)*Math.cos(l)*o,t.y+Math.sin(l)*o,t.z+Math.cos(h)*Math.cos(l)*o];this.fly({pos:c,target:[t.x,t.y,t.z]},e.duration??1.2)}frame(i,e){i.length&&this.fly(PM(i,this,e),e.duration)}get flying(){return this.t<1}get rotateDelay(){return Math.max(0,this.idleSince-performance.now())}update(i,e=!0){if(this.t<1){this.t=Math.min(1,this.t+i/this.duration);let t=RM(this.t);this.camera.position.lerpVectors(this.from.pos,this.to.pos,t),this.controls.target.lerpVectors(this.from.target,this.to.target,t);let n=this.from.fov+(this.to.fov-this.from.fov)*t;Math.abs(n-this.camera.fov)>.001&&(this.camera.fov=n,this.camera.updateProjectionMatrix())}this.controls.autoRotate=e&&this.idleRotate&&this.t>=1&&performance.now()>this.idleSince,this.controls.update(i)}resize(i,e){this.camera.aspect=i/Math.max(e,1),this.fitAspect=this.camera.aspect,this.camera.updateProjectionMatrix()}dispose(){this.controls.dispose()}};function Vs(i){return i.setUsage(Yh),i.onUpload(()=>{let e=i;e.updateRanges?e.updateRanges.length=0:e.updateRange&&(e.updateRange.count=-1)}),i}function Nt(i,e,t,n=0,s=0,r=0,a=1){let o=i.itemSize,l=i.array,h=e*o,c=h+o*a;if(l[h]===Math.fround(t)&&(o<2||l[h+1]===Math.fround(n))&&(o<3||l[h+2]===Math.fround(s))&&(o<4||l[h+3]===Math.fround(r)))return;for(let d=h;d<c;d+=o)l[d]=t,o>1&&(l[d+1]=n),o>2&&(l[d+2]=s),o>3&&(l[d+3]=r);let p=i,u=p.updateRanges;if(u){let d=u[u.length-1];if(d||(i.needsUpdate=!0),!d||h>d.start+d.count+128){if(u.push({start:h,count:c-h}),u.length>8){let m=0,v=1/0;for(let b=0;b+1<u.length;b++){let S=u[b+1].start-u[b].start-u[b].count;S<v&&(v=S,m=b)}let g=u[m],f=u.splice(m+1,1)[0],_=Math.max(g.start+g.count,f.start+f.count);g.start=Math.min(g.start,f.start),g.count=_-g.start}}else{let m=Math.max(c,d.start+d.count);d.start=Math.min(h,d.start),d.count=m-d.start}}else if(p.updateRange){let d=p.updateRange;if(d.count<0)d.offset=h,d.count=c-h,i.needsUpdate=!0;else{let m=Math.max(c,d.offset+d.count);d.offset=Math.min(h,d.offset),d.count=m-d.offset}}}var Kr=24,Bc=32,Pi=256,Xf=class{stride;texture;data;source;box=new Ts;resident=!1;changed=0;constructor(i,e){this.stride=e,this.data=new Float32Array(Pi*e*i*4),this.texture=new mn(this.data,Pi*e,i,ei,Vt),this.source=new mn(this.data,Pi*e,i,ei,Vt),this.texture.onUpdate=()=>{this.resident=!0},this.touch()}touch(){this.resident=!1,this.texture.clearUpdateRanges?.(),this.texture.needsUpdate=!0}mark(i){this.changed++;let e=this.texture.updateRanges;if(!this.resident||!e||e.length>16)return;let t=this.stride*4,n=e[e.length-1];n&&n.start>=(i-i%Pi)*t?n.count=(i+1)*t-n.start:e.push({start:i*t,count:t})}commit(i,e){if(!this.changed)return;let t=this.texture.updateRanges;if(t&&(!this.resident||t.length>16||this.changed*2>i)&&(t.length=0),t?.length>1&&e&&Number.parseInt("188",10)>=187){let n=Pi*this.stride,s=0;for(let r=0;r<t.length;){let{start:a,count:o}=t[r],l=r+1;for(;l<t.length&&t[l].count===o&&t[l].start===a+(l-r)*n*4;)l++;if(l===r+1)t[s++]=t[r];else{let h=a/4%n,c=Math.floor(a/4/n);this.box.min.set(h,c),this.box.max.set(h+o/4,c+l-r),e.copyTextureToTexture(this.source,this.texture,this.box,this.box.min)}r=l}if(t.length=s,!s){this.changed=0;return}}this.resident&&(this.texture.needsUpdate=!0),this.resident=!1,this.changed=0}};function Os(i,e,t,n,s,r){return i[e]===Math.fround(t)&&i[e+1]===Math.fround(n)&&i[e+2]===Math.fround(s)&&i[e+3]===Math.fround(r)?0:(i[e]=t,i[e+1]=n,i[e+2]=s,i[e+3]=r,1)}var LM=`
  attribute vec2 aT;            // t\u3001\u54EA\u4E00\u4FA7
  #ifdef EDGE_BATCH
  uniform sampler2D uEnds;
  uniform sampler2D uEdges;
  uniform int uCount;
  #else
  attribute vec3 iA;
  attribute vec3 iB;
  attribute vec3 iColorA;
  attribute vec3 iColorB;
  attribute vec4 iStyle;        // \u900F\u660E\u5EA6\u3001\u5BBD\u5EA6(px)\u3001\u865A\u7EBF\u3001\u4EAE\u5EA6
  attribute vec4 iFlow;         // \u8FDB\u5EA6\u3001\u4ECE\u7EC8\u70B9\u7B97\u3001\u5F57\u661F\u5F3A\u5EA6\u3001\u76F8\u4F4D
  attribute vec2 iArc;          // \u4E16\u754C\u5750\u6807\u4E2D\u7684\u62F1\u9AD8\u3001\u5C4F\u5E55\u4E0A\u7684\u5E73\u884C\u7EBF\u504F\u79FB
  #endif
  uniform vec2 uResolution;
  uniform float uInk;
  varying float vT;
  varying float vSide;
  varying vec3 vColor;
  varying vec4 vStyle;
  varying vec4 vFlow;
  varying float vLen;
  varying float vDepth;
  vec3 bez(float t, vec3 a, vec3 m, vec3 b) {
    float u = 1.0 - t;
    return u * u * a + 2.0 * u * t * m + t * t * b;
  }
  void main() {
    #ifdef EDGE_BATCH
    int id = gl_InstanceID * ${Bc} + gl_VertexID / 50;
    if (id >= uCount) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    ivec2 uv = ivec2((id % ${Pi}) * 2, id / ${Pi});
    vec4 start = texelFetch(uEnds, uv, 0);
    vec3 iA = start.xyz;
    vec4 end = texelFetch(uEnds, uv + ivec2(1, 0), 0);
    vec2 iArc = vec2(start.w, end.w);
    vec3 iB = end.xyz;
    uv.x *= 2;
    vec3 iColorA = texelFetch(uEdges, uv, 0).xyz;
    vec3 iColorB = texelFetch(uEdges, uv + ivec2(1, 0), 0).xyz;
    vec4 iStyle = texelFetch(uEdges, uv + ivec2(2, 0), 0);
    vec4 iFlow = texelFetch(uEdges, uv + ivec2(3, 0), 0);
    #endif
    float t = aT.x;
    vec3 mid = (iA + iB) * 0.5 + vec3(0.0, iArc.x, 0.0);
    vec3 p = bez(t, iA, mid, iB);
    vec3 q = bez(min(t + 0.01, 1.0), iA, mid, iB);
    vec3 q0 = bez(max(t - 0.01, 0.0), iA, mid, iB);
    vec4 cp = projectionMatrix * viewMatrix * vec4(p, 1.0);
    vec4 cq = projectionMatrix * viewMatrix * vec4(q, 1.0);
    vec4 c0 = projectionMatrix * viewMatrix * vec4(q0, 1.0);
    vec2 sp = cp.xy / cp.w * uResolution;
    vec2 dir = normalize((cq.xy / cq.w - c0.xy / c0.w) * uResolution + vec2(1e-6));
    vec2 nrm = vec2(-dir.y, dir.x);
    // \u7EB8\u4E0A\u7684\u7EBF\u6CA1\u6709\u5149\u6655\u6491\u7740\uFF0C\u540C\u6837\u7684\u50CF\u7D20\u5BBD\u663E\u5F97\u7EC6\uFF1A\u52A0\u4E00\u70B9
    float wide = iStyle.y + uInk * (0.12 + 0.44 * smoothstep(0.08, 0.46, iStyle.x));
    float w = wide + 1.0; // \u591A\u7559 1px \u505A\u6297\u952F\u9F7F\uFF1A\u82AF\u662F iStyle.y \u5BBD\uFF0C\u4E24\u8FB9\u5404\u534A\u4E2A\u50CF\u7D20\u7684\u8FC7\u6E21
    cp.xy += nrm * (aT.y * w + 8.0 * t * (1.0 - t) * iArc.y) / uResolution * cp.w;
    gl_Position = cp;
    vT = t;
    vSide = aT.y;
    vColor = mix(iColorA, iColorB, t);
    vStyle = iStyle;
    vStyle.y = wide;
    vFlow = iFlow;
    vLen = distance(iA, iB) + abs(iArc.x);
    vDepth = cp.w;
  }`,NM=`
  uniform float uTime;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uInk;
  varying float vT;
  varying float vSide;
  varying vec3 vColor;
  varying vec4 vStyle;
  varying vec4 vFlow;
  varying float vLen;
  varying float vDepth;
  void main() {
    float prog = vFlow.x;
    float t = vFlow.y > 0.5 ? 1.0 - vT : vT;
    if (t > prog) discard;
    if (vStyle.z > 0.5 && fract(vT * vLen / 0.7) > 0.55) discard;
    // \u82AF\u5360 width / (width + 1)\uFF0C\u5916\u9762\u534A\u4E2A\u50CF\u7D20\u8FC7\u6E21\u5230 0\uFF1A\u7EC6\u7EBF\u5C31\u662F\u7EC6\u7EBF\uFF0C\u4E0D\u4F1A\u88AB\u8FC7\u6E21\u5E26\u6491\u7C97
    float core = vStyle.y / (vStyle.y + 1.0);
    float edge = 1.0 - smoothstep(max(0.0, core - 0.28 * uInk), 1.0, abs(vSide));
    float a = vStyle.x * edge;
    vec3 c = vColor * vStyle.w;
    if (uInk > 0.5) {
      // \u7EB8\u4E0A\u7740\u58A8\uFF1A\u989C\u8272\u4E0D\u53D8\uFF0C\u8F7B\u91CD\u90FD\u5728\u900F\u660E\u5EA6\u4E0A\uFF1B\u4EAE\u5EA6\u8D85\u8FC7 1 \u7684\u7EBF\u58A8\u66F4\u91CD\u3002\u53E0\u52A0\u6DF7\u5408\u91CC\u6DE1\u6DE1\u4E00\u6761\u5728\u6697\u5E95\u4E0A\u770B\u5F97\u89C1\uFF0C\u7EB8\u4E0A\u8981\u91CD\u4E00\u4E9B
      float over = clamp(vStyle.w - 1.0, 0.0, 1.0);
      vec3 ink = vColor * (1.0 - 0.35 * over);
      // \u53EA\u7ED9\u7EBF\u82AF\u505A\u4F3D\u9A6C\u8865\u507F\uFF0C\u4FDD\u7559\u8FB9\u7F18\u7684\u4E9A\u50CF\u7D20\u8986\u76D6\u7387\u3002
      float al = (1.0 - pow(1.0 - clamp(vStyle.x * min(vStyle.w, 1.0), 0.0, 1.0), 2.25 + smoothstep(0.1, 0.46, vStyle.x))) * edge;
      if (vFlow.z > 0.0) {
        float period = 6.0 + fract(vFlow.w * 7.3) * 5.0;
        float head = fract(uTime / period + vFlow.w) * 3.0 - 1.0;
        float d = vT - head;
        float k = d > 0.0 ? exp(-d * d / 0.0006) : exp(d / 0.09) * 0.75;
        k = clamp(k * vFlow.z, 0.0, 1.0);
        ink = mix(ink, vColor * 0.5, k);
        al = max(al, k * edge);
      }
      if (prog < 0.999) {
        float tip = exp(-pow((t - prog) / 0.025, 2.0));
        ink = mix(ink, vColor * 0.5, tip);
        al = max(al, tip * edge);
      }
      float fogI = smoothstep(uFogNear, uFogFar, vDepth);
      gl_FragColor = vec4(ink, al * (1.0 - fogI * 0.75));
      return;
    }
    // \u5F57\u661F\uFF1A\u5927\u90E8\u5206\u65F6\u95F4\u4E0D\u5728\u8FB9\u4E0A\uFF0C\u6240\u4EE5\u662F\u201C\u5076\u5C14\u6ED1\u8FC7\u4E00\u9897\u201D\uFF1B\u5934\u4EAE\u3001\u5C3E\u5DF4\u62D6\u5728\u540E\u9762
    if (vFlow.z > 0.0) {
      float period = 6.0 + fract(vFlow.w * 7.3) * 5.0;
      float head = fract(uTime / period + vFlow.w) * 3.0 - 1.0;
      float d = vT - head;
      float k = d > 0.0 ? exp(-d * d / 0.0006) : exp(d / 0.09) * 0.75;
      k *= vFlow.z;
      c += mix(vColor, vec3(1.0), 0.55) * k * 2.4;
      a = max(a, k * edge);
    }
    // \u957F\u5230\u4E00\u534A\u65F6\uFF0C\u7B14\u5C16\u4EAE\u4E00\u70B9
    if (prog < 0.999) {
      float tip = exp(-pow((t - prog) / 0.025, 2.0));
      c += mix(vColor, vec3(1.0), 0.6) * tip * 2.0;
      a = max(a, tip * edge);
    }
    float fog = smoothstep(uFogNear, uFogFar, vDepth);
    gl_FragColor = vec4(c * a * (1.0 - fog * 0.75), 1.0);
  }`,DM=class{textureLimit;mesh;geo;a;b;ca;cb;style;flow;arc;capacity=0;batch=null;material;constructor(i,e,t=0){this.textureLimit=t,this.geo=new gr,this.strips(1),this.material=new xt({uniforms:{uResolution:{value:new Ee(1,1)},uTime:{value:0},uEnds:{value:null},uEdges:{value:null},uCount:{value:0},uFogNear:i.uFogNear,uFogFar:i.uFogFar,uInk:e.uInk},vertexShader:LM,fragmentShader:NM,transparent:!0,depthWrite:!1,blending:e.uInk.value?hi:gi,side:Jt}),this.a=this.b=this.ca=this.cb=this.style=this.flow=this.arc=void 0,this.ensure(256),this.mesh=new wt(this.geo,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}strips(i){let e=[],t=[],n=[];for(let s=0;s<i;s++){let r=e.length/2;for(let a=0;a<=Kr;a++){let o=a/Kr;e.push(o,-1,o,1);let l=r+a*2;a<Kr?t.push(l,l+1,l+2,l+1,l+3,l+2):n.push(r,r+1,l,r+1,l+1,l)}}this.geo.setAttribute("position",new bt(new Float32Array(e.length/2*3),3)),this.geo.setAttribute("aT",new bt(e,2)),this.geo.setIndex(t.concat(n))}ensure(i){let e=i>=(this.batch?384:512)&&this.textureLimit>=Pi*4&&i<=this.textureLimit*Pi,t=e!==!!this.batch,n=e&&i*4<this.capacity;if(!t&&!n&&i<=this.capacity)return;let s=t||n?Math.max(256,i):Math.max(i,this.capacity*2);if(this.capacity>0&&(t||!e)&&this.geo.dispose(),e){if(!this.batch){for(let o of["iA","iB","iColorA","iColorB","iStyle","iFlow","iArc"])this.geo.deleteAttribute(o);this.strips(Bc),this.material.defines.EDGE_BATCH=1,this.material.needsUpdate=!0}this.releaseBatch();let a=Math.min(this.textureLimit,Math.ceil(s/Pi));this.batch={ends:new Xf(a,2),styles:new Xf(a,4)},this.material.uniforms.uEnds.value=this.batch.ends.texture,this.material.uniforms.uEdges.value=this.batch.styles.texture,this.capacity=a*Pi;return}this.batch&&(this.releaseBatch(),delete this.material.defines.EDGE_BATCH,this.material.needsUpdate=!0,this.strips(1));let r=a=>Vs(new Ei(new Float32Array(s*a),a));this.a=r(3),this.b=r(3),this.ca=r(3),this.cb=r(3),this.style=r(4),this.flow=r(4),this.arc=r(2),this.geo.setAttribute("iA",this.a),this.geo.setAttribute("iB",this.b),this.geo.setAttribute("iColorA",this.ca),this.geo.setAttribute("iColorB",this.cb),this.geo.setAttribute("iStyle",this.style),this.geo.setAttribute("iFlow",this.flow),this.geo.setAttribute("iArc",this.arc),this.capacity=s}setInk(i){this.material.blending=i.uInk.value?hi:gi}setResolution(i,e){this.material.uniforms.uResolution.value.set(i,e)}touch(){this.batch?.ends.touch(),this.batch?.styles.touch()}update(i,e,t,n){this.ensure(i.length);let s=0,r=!1,a=!1;for(let l=0;l<i.length;l++){let h=i[l];if(!h.visible||h.alpha<=.003)continue;(h.arc!==0||h.bend)&&(r=!0),h.flow>0&&(a=!0);let c=Tn(h.colorA),p=Tn(h.colorB);if(this.batch){let u=this.batch.ends,d=this.batch.styles,m=s*8,v=l*6;Os(u.data,m,e[v],e[v+1],e[v+2],h.arc)+Os(u.data,m+4,e[v+3],e[v+4],e[v+5],h.bend??0)&&u.mark(s);let g=s*16;Os(d.data,g,c[0],c[1],c[2],0)+Os(d.data,g+4,p[0],p[1],p[2],0)+Os(d.data,g+8,h.alpha,h.width,+!!h.dash,h.intensity)+Os(d.data,g+12,h.progress,+!!h.fromTarget,h.flow,h.phase)&&d.mark(s),s++}else Nt(this.a,s,e[l*6],e[l*6+1],e[l*6+2]),Nt(this.b,s,e[l*6+3],e[l*6+4],e[l*6+5]),Nt(this.ca,s,c[0],c[1],c[2]),Nt(this.cb,s,p[0],p[1],p[2]),Nt(this.style,s,h.alpha,h.width,+!!h.dash,h.intensity),Nt(this.flow,s,h.progress,+!!h.fromTarget,h.flow,h.phase),Nt(this.arc,s,h.arc,h.bend??0),s++}let o=this.batch?Bc:1;return this.geo.instanceCount=Math.ceil(s/o),this.geo.setDrawRange(r?0:o*Kr*6,r?o*Kr*6:o*6),this.batch&&(this.batch.ends.commit(s,n),this.batch.styles.commit(s,n),this.material.uniforms.uCount.value=s),this.material.uniforms.uTime.value=t,a}releaseBatch(){this.batch?.ends.texture.dispose(),this.batch?.styles.texture.dispose(),this.batch=null,this.material.uniforms.uEnds.value=this.material.uniforms.uEdges.value=null}dispose(){this.releaseBatch(),this.geo.dispose(),this.material.dispose()}};function FM(i,e){return{uFogNear:{value:i},uFogFar:{value:e}}}function UM(i,e,t={near:12,far:125}){i.uFogNear.value=e+t.near,i.uFogFar.value=e+t.far}function OM(i){let e={uInk:{value:0},uPaper:{value:new Ie}};return yp(e,i),e}function yp(i,e){i.uInk.value=+(e.scheme==="light"),i.uPaper.value.set(e.background)}var sn=2048,qf=9,Yf=3,Cn=64,BM={top:0,right:0,bottom:0,left:0},$f="\u2026",Zf=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function Mp(i){return Zf?Array.from(Zf.segment(i),e=>e.segment):Array.from(i)}function bp(i,e,t,n){if(!(t>0)||n(i+e)<=t)return i+e;let s=Mp(i),r=0,a=s.length;for(;r<a;){let o=r+a+1>>1;n(s.slice(0,o).join("").trimEnd()+$f+e)<=t?r=o:a=o-1}return s.slice(0,Math.max(1,r)).join("").trimEnd()+$f+e}var kM=`
  attribute vec4 iRect;   // \u6587\u5B57\u7684\u5C4F\u5E55\u8FB9\u754C\uFF0C\u5DE6\u4E0A\u5230\u53F3\u4E0B
  attribute vec2 iStem;   // \u5F15\u7EBF\u7684\u6A2A\u5750\u6807\u3001\u6709\u5411\u957F\u5EA6
  attribute vec4 iUv;
  attribute vec3 iColor;
  attribute float iAlpha;
  uniform vec2 uResolution;
  varying vec2 vLine;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 px = mix(iRect.xy, iRect.zw, vec2(position.x + 0.5, 0.5 - position.y));
    px.y += iStem.y * (iStem.y < 0.0 ? 0.5 + position.y : 0.5 - position.y);
    gl_Position = vec4(px / uResolution * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
    vLine = vec2(px.x - iStem.x, iStem.y < 0.0 ? iRect.y - px.y : px.y - iRect.w);
    vUv = mix(iUv.xy, iUv.zw, vec2(position.x + 0.5, (iRect.w - px.y) / (iRect.w - iRect.y)));
    vColor = iColor;
    vAlpha = iAlpha;
  }`,zM=`
  uniform sampler2D uAtlas;
  uniform vec3 uHalo;
  uniform float uInk;
  varying vec2 vLine;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    if (vLine.y > 0.0) {
      gl_FragColor = vec4(vColor, 0.38 * vAlpha * (1.0 - smoothstep(0.0, 1.0, abs(vLine.x))));
      #include <colorspace_fragment>
      return;
    }
    vec4 t = texture2D(uAtlas, vUv);
    float fill = t.r;
    float halo = t.g;
    float a = max(fill, halo * 0.82) * vAlpha;
    if (a < 0.004) discard;
    // \u7EB8\u4E0A\u7684\u6DF1\u5B57\uFF1A\u6536\u7A84\u56FE\u96C6\u91C7\u6837\u7684\u7070\u8FB9\uFF0C\u767D\u63CF\u8FB9\u906E\u4F4F\u7A7F\u8FC7\u6587\u5B57\u7684\u7EC6\u7EBF\u3002
    if (uInk > 0.5) {
      fill = smoothstep(0.0, 0.82, fill);
      a = max(t.r, halo) * (1.0 - pow(1.0 - clamp(vAlpha, 0.0, 1.0), 1.55));
    }
    gl_FragColor = vec4(mix(uHalo, vColor, fill), a);
    #include <colorspace_fragment>
  }`;function GM(i,e,t,n){return i.full||!(t>0)?i.text+e:bp(i.text,e,Math.max(t-6,1e-6),n)}var Pl=class{theme;mesh;canvas=document.createElement("canvas");ctx;texture;resident=!1;dirty=new Ts;source=new Ki(this.canvas);entries=new Map;shelfX=0;shelfY=0;shelfH=0;scale;stem;rect;uv;color;alphaAttr;shown;capacity;grid=new Map;rects;sizes=new Map;side;heights;order=[];drawn=[];zoom;onScreen;accepted;ent;constructor(i,e=6e3,t=Math.min(window.devicePixelRatio||1,2)){this.theme=i,this.capacity=e,this.scale=t,this.canvas.width=sn,this.canvas.height=256,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!1}),this.reset(),this.texture=new Ki(this.canvas),this.texture.onUpdate=()=>{this.resident=!0},this.texture.colorSpace=vi,this.texture.minFilter=Et,this.texture.magFilter=Et,this.texture.generateMipmaps=!1;let n=new ki(1,1),s=o=>Vs(new Ei(new Float32Array(e*o),o));this.stem=s(2),this.rect=s(4),this.uv=s(4),this.color=s(3),this.alphaAttr=s(1),n.setAttribute("iStem",this.stem),n.setAttribute("iRect",this.rect),n.setAttribute("iUv",this.uv),n.setAttribute("iColor",this.color),n.setAttribute("iAlpha",this.alphaAttr);let r=Tn(i.label.halo),a=new xt({uniforms:{uAtlas:{value:this.texture},uResolution:{value:new Ee(1,1)},uHalo:{value:new Ie().setRGB(r[0],r[1],r[2])},uInk:{value:+(i.scheme==="light")}},vertexShader:kM,fragmentShader:zM,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new ys(n,a,e),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=10,this.shown=new Float32Array(e),this.rects=new Float32Array(e*4),this.side=new Int8Array(e),this.heights=new Float32Array(e),this.zoom=new Float32Array(e).fill(1),this.onScreen=new Uint8Array(e),this.accepted=new Uint8Array(e),this.ent=Array(e).fill(null)}touch(){this.resident=!1,this.dirty.makeEmpty(),this.texture.needsUpdate=!0}upload(i){this.dirty.isEmpty()||(Number.parseInt("188",10)<187||!i.capabilities.isWebGL2?this.touch():(i.copyTextureToTexture(this.source,this.texture,this.dirty,this.dirty.min),this.dirty.makeEmpty()))}get capacityOf(){return this.capacity}setResolution(i,e){this.grid.clear(),this.mesh.material.uniforms.uResolution.value.set(i,e)}reset(){let i=this.ctx;i.globalCompositeOperation="source-over",i.fillStyle="#000",i.fillRect(0,0,sn,this.canvas.height),this.entries.clear(),this.shelfX=this.shelfY=this.shelfH=0}key(i,e,t){return`${i.text}|${e}|${i.size}|${i.weight}|${+!!i.mono}|${+!!i.strike}|${i.full?0:t}`}measure(i,e,t){let n=this.key(i,e,t),s=this.sizes.get(n);if(s)return s;let r=this.ctx;r.font=`${i.weight} ${i.size*this.scale}px ${i.mono?this.theme.mono:this.theme.font}`;let a=p=>r.measureText(p).width/this.scale,o=GM(i,e,t,a),l=a(o),h=Math.ceil(i.size*1.35),c={text:o,tw:l,w:Math.ceil(l+6),h:h+6};return this.sizes.size>2e4&&this.sizes.clear(),this.sizes.set(n,c),c}entry(i,e,t){let n=this.key(i,e,t),s=this.entries.get(n);if(s)return s;let r=this.scale,{w:a,h:o,text:l,tw:h}=this.measure(i,e,t),c=Math.ceil(i.size*1.35),p=a*r,u=o*r;if(this.shelfX+p>sn&&(this.shelfX=0,this.shelfY+=this.shelfH+2,this.shelfH=0),this.shelfY+u>sn)return null;if(this.shelfY+u>this.canvas.height){let b=this.canvas;this.canvas=document.createElement("canvas"),this.canvas.width=sn,this.canvas.height=2**Math.ceil(Math.log2(this.shelfY+u)),this.ctx=this.canvas.getContext("2d"),this.ctx.fillStyle="#000",this.ctx.fillRect(0,0,sn,this.canvas.height),this.ctx.drawImage(b,0,0),this.texture.dispose(),this.texture.image=this.canvas,this.source.image=this.canvas,this.touch()}let d=this.ctx;d.font=`${i.weight} ${i.size*r}px ${i.mono?this.theme.mono:this.theme.font}`;let m=this.shelfX,v=this.shelfY;this.shelfX+=p+2,this.shelfH=Math.max(this.shelfH,u);let g=m+p/2,f=v+(Yf+c/2)*r;d.textAlign="center",d.textBaseline="middle",d.lineJoin="round",d.globalCompositeOperation="lighter",d.lineWidth=3.2*r,d.strokeStyle="rgb(0,255,0)",d.strokeText(l,g,f),d.fillStyle="rgb(255,0,0)",d.fillText(l,g,f),i.strike&&d.fillRect(m+Yf*r,f-.6*r,h*r,1.3*r),d.globalCompositeOperation="source-over";let _={u0:m/sn,bottom:v+u,u1:(m+p)/sn,top:v};if(this.entries.set(n,_),this.resident){let{min:b,max:S}=this.dirty,M=this.canvas.height;b.x=Math.max(0,Math.min(b.x,Math.floor(m)-1)),b.y=Math.max(0,Math.min(b.y,M-Math.ceil(v+u)-1)),S.x=Math.min(sn,Math.max(S.x,Math.ceil(m+p)+1)),S.y=Math.min(M,Math.max(S.y,M-Math.floor(v)+1))}return _}reserve(i,e,t,n,s){for(let r=Math.floor(e/Cn);r<=Math.floor(n/Cn);r++)for(let a=Math.floor(t/Cn);a<=Math.floor(s/Cn);a++){let o=r*73856+a,l=this.grid.get(o);l?l.push(i):this.grid.set(o,[i])}}conflict(i,e,t){let n=this.rects,s=n[e*4]-t,r=n[e*4+2]+t,a=n[e*4+1]-t,o=n[e*4+3]+t,l=0;for(let h=Math.floor(s/Cn);h<=Math.floor(r/Cn);h++)for(let c=Math.floor(a/Cn);c<=Math.floor(o/Cn);c++){let p=this.grid.get(h*73856+c);if(p)for(let u=p.length-1;u>=0;u--){let d=p[u];if(d<0){let m=i[~d],v=m.point;if(v===i[e].point||s>=v.x+v.radius||r<=v.x-v.radius||a>=v.y+v.radius||o<=v.y-v.radius)continue;if(this.accepted[~d]&&m.look.priority>i[e].look.priority&&s<v.x&&r>v.x&&a<v.y&&o>v.y)return 2;l=1}else if(d!==i[e].parent&&s<n[d*4+2]&&r>n[d*4]&&a<n[d*4+3]&&o>n[d*4+1])return 2}}return l}position(i,e,t){let n=e.parent,s=this.rects,r=this.heights[i],a=n<0?e.point.y-t*(e.point.radius+qf*this.zoom[i]):t>0?s[n*4+1]:s[n*4+3];s[i*4+1]=t>0?a-r:a,s[i*4+3]=t>0?a:a+r}update(i,e,t,n,s=0,r=160,a=160,o=BM){if(r<=0)return this.resetFades(),!1;let l=Math.min(i.length,this.capacity),{order:h,onScreen:c,accepted:p,side:u,rects:d}=this,m=o.left,v=e-o.right,g=o.top,f=t-o.bottom;h.length=0;for(let x of this.grid.values())x.length=0;c.fill(0,0,l);for(let x=0;x<l;x++){let w=i[x],T=w.point;if(!T.depth||T.x<m||T.x>v||T.y<g||T.y>f)continue;if(w.parent<0&&w.alpha>.2&&(T.radius>=2.5||w.look.full)){let z=Math.min(T.radius,32);this.reserve(~x,T.x-z,T.y-z,T.x+z,T.y+z)}if(w.look.alpha*w.alpha<=.01&&this.shown[x]<.01)continue;let E=this.measure(w.look,w.tail??"",a),I=s>0?Math.min(1.4,Math.max(.78,s/T.depth)):1,L=Math.min(I,(v-m)/E.w);this.zoom[x]=L,this.heights[x]=E.h*L;let P=E.w*L,U=Math.max(m,Math.min(T.x-P/2,v-P));d[x*4]=U,d[x*4+2]=U+P,c[x]=1,w.look.alpha*w.alpha>.01&&h.push(x)}h.sort((x,w)=>i[w].look.priority-i[x].look.priority||p[w]-p[x]||x-w),p.fill(0,0,l);let _=0;for(let x of h){if(_>=r)break;let w=i[x],T=w.parent;if(T>=0&&!p[T])continue;let E=T>=0?u[T]:u[x]||1,I=u[x]?0:4;this.position(x,w,E);let L=d[x*4+1]<g||d[x*4+3]>f?2:this.conflict(i,x,I),P=E;if(L&&T<0&&!u[x]){this.position(x,w,-E);let U=d[x*4+3]>f?2:this.conflict(i,x,I);U<L?(P=-E,L=U):this.position(x,w,E)}L!==2&&(u[x]=P,p[x]=1,_++,this.reserve(x,d[x*4],d[x*4+1],d[x*4+2],d[x*4+3]))}let b=Math.min(1,n*9),S=!1,M=this.ent;for(let x=0;x<l;x++){if(!p[x]&&u[x]){let E=i[x],I=E.parent;this.position(x,E,u[x]),!c[x]||_>=r||I>=0&&!p[I]||d[x*4+1]<g||d[x*4+3]>f||this.conflict(i,x,0)===2?this.shown[x]=0:(this.reserve(x,d[x*4],d[x*4+1],d[x*4+2],d[x*4+3]),_++)}let w=p[x]?i[x].look.alpha*i[x].alpha:0,T=w-this.shown[x];Math.abs(T)<.001?this.shown[x]=w:(this.shown[x]+=T*b,S=!0),!p[x]&&this.shown[x]<.01&&u[x]&&(u[x]=0,S=!0)}for(let x=0;x<2;x++){let w=!1;M.fill(null,0,l);for(let T=0;T<l;T++){if(this.shown[T]<.01||!c[T])continue;let E=this.entry(i[T].look,i[T].tail??"",a);if(!E){w=!0;break}M[T]=E}if(!w)break;this.reset(),this.touch()}this.drawn.length=0;let y=0;for(let x=0;x<l;x++){let w=M[x];if(!w)continue;let T=i[x],E=Tn(T.look.color);this.drawn.push(x),Nt(this.stem,y,T.point.x,T.parent<0?u[x]*qf*this.zoom[x]:0),Nt(this.rect,y,d[x*4],d[x*4+1],d[x*4+2],d[x*4+3]),Nt(this.uv,y,w.u0,1-w.bottom/this.canvas.height,w.u1,1-w.top/this.canvas.height),Nt(this.color,y,E[0],E[1],E[2]),Nt(this.alphaAttr,y,this.shown[x]),y++}return this.mesh.count=y,S}pick(i,e){let t=this.rects;for(let n of this.drawn)if(!(!this.accepted[n]||this.shown[n]<.15)&&i>=t[n*4]&&i<=t[n*4+2]&&e>=t[n*4+1]&&e<=t[n*4+3])return n;return-1}resetFades(){this.mesh.count=0,this.shown.fill(0),this.side.fill(0),this.accepted.fill(0),this.drawn.length=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.source.dispose()}},Il={halo:0,ring:1,ghost:2,pulse:3},VM=`
  attribute vec3 iCenter;
  attribute vec3 iColor;
  attribute vec4 iMark; // \u5C3A\u5BF8\uFF08\u4E16\u754C\u5355\u4F4D\uFF09\u3001\u900F\u660E\u5EA6\u3001\u79CD\u7C7B\u3001\u53C2\u6570
  uniform float uInk;
  varying vec2 vUv;
  varying vec3 vColor;
  varying vec4 vMark;
  varying float vDepth;
  void main() {
    vec4 mv = viewMatrix * vec4(iCenter, 1.0);
    // \u4EAE\u8272\u8282\u70B9\u7684\u767D\u8FB9\u4E5F\u5360\u7A7A\u95F4\uFF0C\u5B9E\u7EBF\u548C\u865A\u7EBF\u5708\u7559\u5728\u5916\u9762\u3002
    float gap = (iMark.z == 1.0 || iMark.z == 2.0) ? 1.0 + 0.44 * uInk : 1.0;
    mv.xy += position.xy * iMark.x * gap;
    vDepth = -mv.z;
    vUv = position.xy * 2.0;
    vColor = iColor;
    vMark = iMark;
    gl_Position = projectionMatrix * mv;
  }`,HM=`
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uInk;
  varying vec2 vUv;
  varying vec3 vColor;
  varying vec4 vMark;
  varying float vDepth;
  void main() {
    float d = length(vUv);
    float a = 0.0;
    int kind = int(vMark.z + 0.5);
    if (kind == 0) {
      a = exp(-d * d * 5.5) * 0.9 + exp(-d * d * 22.0) * 0.4;
    } else if (kind == 1) {
      float width = uInk > 0.5 ? clamp(fwidth(d), 0.04, 0.22) : 0.06;
      a = 1.0 - smoothstep(0.0, width, abs(d - 0.78));
    } else if (kind == 2) {
      float ang = atan(vUv.y, vUv.x);
      float dash = step(0.45, fract(ang / 6.2831853 * 14.0));
      a = (1.0 - smoothstep(0.0, 0.07, abs(d - 0.74))) * dash;
    } else {
      float r = 0.25 + vMark.w * 0.75;
      a = (1.0 - smoothstep(0.0, 0.06, abs(d - r))) * (1.0 - vMark.w);
    }
    if (d > 1.0) discard;
    float fog = smoothstep(uFogNear, uFogFar, vDepth);
    if (uInk > 0.5) {
      // \u9759\u6B62\u65F6\u53EA\u7559\u4E00\u5C42\u5F88\u6D45\u7684\u540C\u8272\u6295\u5F71\uFF0C\u8282\u70B9\u5BC6\u96C6\u65F6\u9690\u53BB\u3002
      float k = kind == 0 ? smoothstep(0.045, 0.16, vMark.y) * 0.85 : 1.0;
      float al = clamp(a * vMark.y * k, 0.0, 1.0);
      gl_FragColor = vec4(vColor, (1.0 - pow(1.0 - al, 2.2)) * (1.0 - fog * 0.7));
      return;
    }
    gl_FragColor = vec4(vColor * a * vMark.y * (1.0 - fog * 0.7), 1.0);
  }`,Jf=class{capacity;mesh;center;color;mark;n=0;constructor(i,e,t=4096){this.capacity=t;let n=new ki(1,1);this.center=Vs(new Ei(new Float32Array(t*3),3)),this.color=Vs(new Ei(new Float32Array(t*3),3)),this.mark=Vs(new Ei(new Float32Array(t*4),4)),n.setAttribute("iCenter",this.center),n.setAttribute("iColor",this.color),n.setAttribute("iMark",this.mark);let s=new xt({uniforms:{uFogNear:i.uFogNear,uFogFar:i.uFogFar,uInk:e.uInk},vertexShader:VM,fragmentShader:HM,transparent:!0,depthWrite:!1,blending:e.uInk.value?hi:gi});this.mesh=new ys(n,s,t),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=2}setInk(i){this.mesh.material.blending=i.uInk.value?hi:gi}begin(){this.n=0}push(i,e,t,n,s,r,a,o=0){if(this.n>=this.capacity||r<=.002||n<=0)return;let l=this.n++,h=Tn(s);Nt(this.center,l,i,e,t),Nt(this.color,l,h[0],h[1],h[2]),Nt(this.mark,l,n,r,a,o)}end(){this.mesh.count=this.n}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},WM={bead:0,octa:1,prism:2,tablet:3,page:4,star:5,square:6,triangle:7},Sp=[.7,.72,.75,.79,.83,.86];function XM(i){return i.r*Sp[i.mag]}function wp(i){return i**.7}var Kf=1.75,Tp=1,qM=.18,YM=.7;function $M(i,e){return e?Math.max(1.7,i*1.18):Math.max(Tp,i)}var ZM=`
  attribute vec3 iCenter;
  attribute vec3 iColor;
  attribute vec4 iParams; // \u4EAE\u5EA6\u3001\u900F\u660E\u5EA6\u3001\u5E7D\u7075\u3001\u5F62\u72B6
  attribute float iSize;  // \u5149\u70B9\u534A\u5F84\uFF08\u4E16\u754C\u5355\u4F4D\uFF09
  uniform float uViewHeight;
  uniform float uInk;
  varying vec2 vUv;
  varying vec3 vColor;
  varying vec4 vParams;
  varying float vDepth;
  void main() {
    vec4 mv = viewMatrix * vec4(iCenter, 1.0);
    vDepth = -mv.z;
    // \u6697\u5E95\u4E0A\u7684\u8282\u70B9\u5916\u9762\u6709\u4E00\u5708\u5149\uFF0C\u770B\u7740\u6BD4\u5B9E\u9645\u5927\uFF1B\u7EB8\u4E0A\u6CA1\u6709\uFF0C\u753B\u5927\u4E00\u70B9\u8865\u56DE\u6765
    float size = iSize * (1.0 + ${qM} * uInk);
    float px = size * projectionMatrix[1][1] / max(vDepth, 0.001) * uViewHeight * 0.5;
    float k = iSize > 0.0 ? max(1.0, (${Tp.toFixed(1)} + ${YM} * uInk) / max(px, 1e-4)) : 0.0;
    mv.xy += position.xy * size * k * ${Kf.toFixed(2)};
    vUv = position.xy * ${Kf.toFixed(2)};
    vColor = iColor;
    vParams = iParams;
    gl_Position = projectionMatrix * mv;
  }`,JM=`
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uInk;
  uniform vec3 uPaper;
  varying vec2 vUv;
  varying vec3 vColor;
  varying vec4 vParams;
  varying float vDepth;
  void main() {
    vec2 p = vUv;
    vec2 q = abs(p);
    int shape = int(vParams.w + 0.5);
    float d;
    if (shape == 0) d = length(p) - 1.0;
    else if (shape == 1) d = (q.x + q.y) * 0.7071 - 0.88;
    else if (shape == 2) d = max(q.x * 0.866025 + q.y * 0.5, q.y) - 0.94;
    else if (shape == 3) {
      vec2 b = q - vec2(1.22, 0.62);
      d = length(max(b, 0.0)) + min(max(b.x, b.y), 0.0) - 0.1;
    } else if (shape == 5) {
      // Fold the five equal sectors onto one half of the upward point.
      vec2 v = vec2(q.x, p.y);
      const vec2 n108 = vec2(0.309017, -0.951057);
      const vec2 n36 = vec2(0.809017, -0.587785);
      v -= 2.0 * max(dot(v, n108), 0.0) * n108;
      v -= 2.0 * max(dot(v, n36), 0.0) * n36;
      v = vec2(abs(v.x), v.y - 1.50);
      const vec2 edge = vec2(0.419, -0.923);
      float t = clamp(dot(v, edge) / dot(edge, edge), 0.0, 1.0);
      d = length(v - edge * t) * sign(edge.x * v.y - edge.y * v.x);
    } else if (shape == 6) d = max(q.x, q.y) - 0.886227;
    else if (shape == 7) d = max(0.866025 * q.x + 0.5 * p.y, -p.y) - 0.77756;
    else d = pow(pow(q.x, 0.62) + pow(q.y, 0.62), 1.0 / 0.62) - 1.5;
    float aa = max(fwidth(d), 1e-4);
    float core = 1.0 - smoothstep(-aa, aa, d);
    float hot = exp(-dot(p, p) * 1.5);
    // \u4E00\u9897\u73E0\u5B50\uFF1A\u82AF\u7565\u4EAE\uFF0C\u8FB9\u4E0A\u7559\u4E00\u5708\u5F88\u7A84\u7684\u67D4\u8FB9\u3002\u88AB\u70B9\u4EAE\uFF08\u4EAE\u5EA6\u8D85\u8FC7 1\uFF09\u65F6\u82AF\u624D\u53D1\u767D
    vec3 c = mix(vColor, vec3(1.0), 0.1 + 0.16 * hot + 0.3 * hot * clamp(vParams.x - 0.95, 0.0, 1.0)) * vParams.x;
    float rim = exp(-max(d, 0.0) * 6.0) * 0.26 * (1.0 - core);
    float a = (core + rim) * vParams.y;
    if (shape == 3) {
      // \u6241\u677F\uFF08\u8868\uFF09\uFF1A\u6697\u5E95\u4EAE\u8FB9\uFF0C\u50CF\u4E00\u5757\u6807\u724C\uFF0C\u548C\u53D1\u5149\u7684\u5706\u70B9\u4E00\u773C\u5206\u5F97\u5F00
      float border = 1.0 - smoothstep(aa, aa * 2.0 + 0.07, abs(d + 0.14));
      c = vColor * vParams.x * (0.2 + 0.72 * border);
      a = max(core * 0.92, rim) * vParams.y;
    }
    if (vParams.z > 0.5) {
      // \u5E7D\u7075\uFF1A\u53EA\u5269\u4E00\u5708\u7EC6\u8FB9\uFF08\u865A\u7EBF\u5708\u7531\u6807\u8BB0\u5C42\u753B\uFF09
      c = mix(vColor, vec3(1.0), 0.2);
      a = (1.0 - smoothstep(0.0, aa * 1.5 + 0.05, abs(d + 0.08))) * 0.45 * vParams.y;
    }
    float fog = smoothstep(uFogNear, uFogFar, vDepth);
    if (uInk > 0.5) {
      // \u540C\u8272\u6E10\u53D8\u523B\u51FA\u5411\u5149\u9762\u3002\u767D\u8FB9\u9694\u5F00\u76F8\u4EA4\u7684\u7EBF\uFF0C\u5C0F\u5230\u51E0\u4E2A\u50CF\u7D20\u65F6\u53EA\u4FDD\u7559\u8272\u82AF\u3002
      float over = clamp(vParams.x - 1.0, 0.0, 1.0);
      // The light palette uses contrast on paper instead of additive glow.
      float al = 1.0 - pow(1.0 - clamp(vParams.y * vParams.x * 0.78, 0.0, 1.0), 1.55);
      float light = clamp(0.4 + p.y - p.x, 0.0, 1.0);
      vec3 ink = vColor * (0.7 + light * 0.45 - 0.3 * over);
      float edge = min(0.26, aa * 1.55);
      float outline = 1.0 - smoothstep(edge - aa, edge + aa, d);
      float coverage = mix(outline, core, smoothstep(0.15, 0.45, aa));
      if (shape == 3) {
        float border = 1.0 - smoothstep(aa, aa * 2.0 + 0.07, abs(d + 0.14));
        ink = mix(uPaper, ink, 0.3 + 0.7 * border);
      }
      c = mix(uPaper, ink, core / max(coverage, 0.001));
      if (vParams.z > 0.5) {
        c = vColor;
      } else {
        a = coverage * al;
      }
      gl_FragColor = vec4(mix(c, uPaper, fog * 0.6), a);
      return;
    }
    // \u4E0D\u7528\u53E0\u52A0\u6DF7\u5408\uFF1A\u51E0\u5343\u4E2A\u8282\u70B9\u6324\u5728\u4E00\u8D77\u65F6\u524D\u9762\u7684\u76D6\u4F4F\u540E\u9762\u7684\uFF0C\u4E0D\u4F1A\u52A0\u6210\u4E00\u7247\u767D
    gl_FragColor = vec4(c * (1.0 - fog * 0.8), a);
  }`,KM=class{mesh;center;color;params;size;capacity=0;material;geo=new Gt;constructor(i,e){this.material=new xt({uniforms:{uViewHeight:{value:1},uFogNear:i.uFogNear,uFogFar:i.uFogFar,uInk:e.uInk,uPaper:e.uPaper},vertexShader:ZM,fragmentShader:JM,transparent:!0,depthWrite:!1}),this.center=this.color=this.params=this.size=void 0,this.mesh=new wt(this.geo,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.ensure(256)}ensure(i){if(i<=this.capacity)return;let e=Math.max(i,this.capacity*2);this.capacity>0&&this.geo.dispose();let t=new Float32Array(e*12),n=e*4<65536?new Uint16Array(e*6):new Uint32Array(e*6);for(let r=0;r<e;r++){let a=r*4;t.set([-1,1,0,1,1,0,-1,-1,0,1,-1,0],r*12),n.set([a,a+2,a+1,a+2,a+3,a+1],r*6)}this.geo.setAttribute("position",new Yt(t,3)),this.geo.setIndex(new Yt(n,1));let s=r=>Vs(new Yt(new Float32Array(e*4*r),r));this.center=s(3),this.color=s(3),this.params=s(4),this.size=s(1),this.geo.setAttribute("iCenter",this.center),this.geo.setAttribute("iColor",this.color),this.geo.setAttribute("iParams",this.params),this.geo.setAttribute("iSize",this.size),this.capacity=e}build(i){this.ensure(i.length),this.geo.setDrawRange(0,i.length*6)}update(i,e,t,n,s){this.material.uniforms.uViewHeight.value=n;let r=0;for(let a=0;a<i.length;a++){let o=i[a],l=e[a];if(!l?.visible||l.alpha<=0||l.scale<=0)continue;let h=o.r*l.scale*Sp[o.mag]*wp(s[l.layer]??1),c=Tn(l.color);Nt(this.center,r,t[a*3],t[a*3+1],t[a*3+2],0,4),Nt(this.size,r,h,0,0,0,4),Nt(this.color,r,c[0],c[1],c[2],0,4),Nt(this.params,r,l.intensity,l.alpha,+!!l.ghost,WM[o.shape],4),r+=4}this.geo.setDrawRange(0,r/4*6)}dispose(){this.geo.dispose(),this.material.dispose()}};function jf(i,e){let t=e.px,n=`${e.weight??500} ${t}px ${e.font}`,s=document.createElement("canvas"),r=s.getContext("2d");r.font=n;let a=e.spacing??0,o=[...i],l=o.map(d=>r.measureText(d).width),h=Math.ceil(l.reduce((d,m)=>d+m,0)+a*Math.max(0,o.length-1)+t*.6),c=Math.ceil(t*1.5);s.width=h,s.height=c,r.font=n,r.fillStyle="#ffffff",r.textBaseline="middle";let p=t*.3;o.forEach((d,m)=>{r.fillText(d,p,c/2),p+=l[m]+a});let u=new Ki(s);return u.colorSpace=Ft,u.minFilter=Et,u.generateMipmaps=!1,{texture:u,aspect:h/c}}var Zn=6,Ap=1.45,jM=i=>`
  attribute vec3 aDot; // \u9886\u57DF\u4E0B\u6807\u3001\u9760\u8FD1\u8282\u70B9\u7684\u7A0B\u5EA6\u3001\u5F84\u5411\u4F4D\u7F6E
  uniform vec3 uGroupColor[${i}];
  uniform float uGroupEmph[${i}];
  uniform vec3 uTone;
  uniform vec3 uNeutralColor;
  uniform float uNeutral;
  uniform float uLayer;
  uniform float uGround;
  uniform float uShrink;
  uniform float uPixel;
  uniform vec4 uRipple[${Zn}];
  uniform vec3 uRippleColor[${Zn}];
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uInk;
  varying vec4 vColor;
  void main() {
    int g = int(aDot.x + 0.5);
    float near = aDot.y;
    vec3 c = uTone;
    float emph = 0.0;
    if (aDot.x > -0.5) {
      // \u79BB\u8282\u70B9\u8FD1\u7684\u70B9\u5E26\u4E00\u70B9\u70B9\u90A3\u4E2A\u9886\u57DF\u7684\u989C\u8272\uFF1B\u60AC\u505C\u8FD9\u4E2A\u9886\u57DF\u65F6\u66F4\u660E\u663E
      emph = uGroupEmph[g];
      // \u7EB8\u4E0A\u7684\u70B9\u9635\u662F\u4E2D\u6027\u7684\u5E95\u5B50\uFF1A\u5E73\u65F6\u51E0\u4E4E\u4E0D\u5E26\u9886\u57DF\u8272\uFF0C\u60AC\u505C\u8FD9\u4E2A\u9886\u57DF\u65F6\u624D\u663E\u51FA\u6765
      c = mix(uTone, uGroupColor[g], near * (mix(0.28, 0.06, uInk) + 0.55 * emph));
    }
    c = mix(c, uNeutralColor, uNeutral);
    // Paper Atlas: fade the decorative field toward the edge of each layer.
    float radialFade = 1.0 - 0.965 * smoothstep(0.07, 1.0, aDot.z);
    float b = (0.5 + 0.3 * near + 0.5 * emph * near) * (1.0 - 0.2 * aDot.z * aDot.z) * radialFade * mix(mix(0.3, 0.14, uInk), 1.0, uLayer) * mix(0.62, 1.0, uShrink) * smoothstep(0.12, 0.45, uShrink) * uGround;
    // \u7EB8\u4E0A\u7740\u58A8\uFF1A\u989C\u8272\u4E0D\u53D8\uFF0C\u660E\u6697\u653E\u5230\u900F\u660E\u5EA6\u4E0A
    float strength = clamp(b * 0.49, 0.0, 1.0);
    if (uInk < 0.5) c *= b;
    // \u6D9F\u6F2A\uFF1A\u4E00\u5708\u4ECE\u90A3\u4E00\u70B9\u5F80\u5916\u6269
    for (int i = 0; i < ${Zn}; i++) {
      vec4 r = uRipple[i];
      if (r.w > 0.0) {
        float d = distance(position.xz, r.xy);
        float amp = (1.0 - r.z) * exp(-pow((d - r.z * 10.0) / 0.9, 2.0));
        if (uInk < 0.5) c += uRippleColor[i] * amp * 1.3 * r.w;
        else {
          float k = clamp(amp * 1.3 * r.w, 0.0, 1.0);
          c = mix(c, uRippleColor[i], k);
          strength = max(strength, k);
        }
      }
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float fog = 1.0 - smoothstep(uFogNear, uFogFar, -mv.z) * 0.85;
    vColor = uInk < 0.5 ? vec4(c * fog, 1.0) : vec4(c, strength * fog);
    gl_Position = projectionMatrix * mv;
    // \u8FD1\u5927\u8FDC\u5C0F\u3002\u76D8\u88AB\u7F29\u5C0F\u65F6\uFF08\u914D\u89D2\u90A3\u4E00\u5C42\uFF09\u70B9\u4E5F\u8DDF\u7740\u5C0F\u4E00\u70B9\uFF0C\u4E0D\u7136\u663E\u5F97\u5BC6
    gl_PointSize = clamp((1.7 + 0.7 * near) * uPixel * 100.0 / -mv.z, 1.2 * uPixel, 4.6 * uPixel) * mix(0.72, 1.0, uShrink);
  }`,QM=`
  uniform float uInk;
  varying vec4 vColor;
  void main() {
    // \u5C0F\u65B9\u70B9\uFF0C\u8FB9\u4E0A\u6536\u4E00\u70B9
    vec2 q = abs(gl_PointCoord - 0.5);
    float a = 1.0 - smoothstep(0.3, 0.5, max(q.x, q.y));
    gl_FragColor = uInk < 0.5 ? vec4(vColor.rgb * a, 1.0) : vec4(vColor.rgb, vColor.a * (1.0 - smoothstep(0.2, 0.5, length(q))));
  }`,eb=`
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,tb=`
  uniform sampler2D uMap;
  uniform vec3 uTone;
  uniform vec3 uPaper;
  uniform vec3 uNeutralColor;
  uniform float uNeutral;
  uniform float uLayer;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uInk;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vec3 c = texture2D(uMap, vUv).rgb;
    if (uInk > 0.5) {
      // \u4EAE\u8272\u5C42\u9762\uFF1A\u540C\u4E00\u5F20\u8D34\u56FE\u753B\u5206\u533A\u5E95\u8272\u3001\u900F\u5149\u7684\u76D8\u6CBF\u548C\u5916\u4FA7\u6295\u5F71\u3002
      float r = length(vUv - 0.5) * ${2*Ap};
      float px = max(fwidth(r), 0.0001);
      float d = (r - 1.0) / px;
      if (d > 10.0) discard;
      float m = max(max(c.r, c.g), max(c.b, 1e-4));
      vec3 hue = mix(pow(c / m, vec3(2.0)), uNeutralColor, uNeutral);
      vec3 face = mix(uPaper, uTone, 0.03 + 0.11 * r * r);
      face = mix(face, hue, min(m * 2.4, 0.41));
      float rim = 1.0 - smoothstep(0.0, 1.25, abs(d));
      vec3 surface = mix(face, vec3(1.0), smoothstep(-4.0, -1.0, d));
      float inside = 1.0 - smoothstep(0.0, 1.0, d);
      surface = mix(uTone, surface, inside * (1.0 - rim));
      float alpha = mix(0.08 * (1.0 - smoothstep(0.0, 10.0, d)), 0.48, inside);
      float fogI = 1.0 - smoothstep(uFogNear, uFogFar, vDepth) * 0.8;
      gl_FragColor = vec4(surface, max(alpha, rim * 0.54) * sqrt(max(uLayer, 0.0)) * fogI);
      return;
    }
    float l = dot(c, vec3(0.3, 0.59, 0.11));
    c = mix(c, uNeutralColor * l, uNeutral);
    // \u671D\u8D34\u56FE\u8FB9\u7F18\u6DE1\u51FA\uFF0C\u770B\u4E0D\u5230\u65B9\u5F62\u7684\u8FB9
    c *= 1.0 - smoothstep(0.34, 0.5, length(vUv - 0.5));
    float fog = 1.0 - smoothstep(uFogNear, uFogFar, vDepth) * 0.8;
    gl_FragColor = vec4(c * 0.2 * mix(0.2, 1.0, uLayer) * fog, 1.0);
  }`;function Qf({plates:i,textures:e}){for(let t of i){t.dots.geometry.dispose(),t.dotMat.dispose(),t.wash?.geometry.dispose(),t.washMat?.dispose(),t.engraving.geometry.dispose(),t.engraveMat.dispose();for(let n of t.names)n.yaw.children[0].geometry.dispose(),n.mat.dispose()}for(let t of e)t.dispose()}var ib=class{theme;fog;ink;group=new Ui;plates=[];textures=[];cache=new Map;pixel=1;tmp=new Y;grey;constructor(i,e,t){this.theme=i,this.fog=e,this.ink=t,this.grey=new Ie(i.plate.neutral)}setTheme(i){this.dispose(),this.theme=i,this.grey.set(i.plate.neutral)}build(i,e){this.pixel=e;for(let n of this.plates)this.group.remove(n.root);let t=this.cache.get(i);t?this.cache.delete(i):(this.textures=[],t={plates:i.plates.map(n=>this.buildPlate(n,i)),textures:this.textures}),this.cache.set(i,t);for(let[n,s]of this.cache){if(this.cache.size<=2)break;this.cache.delete(n),Qf(s)}this.plates=t.plates,this.textures=t.textures;for(let n of this.plates)this.group.add(n.root),n.dotMat.uniforms.uPixel.value=e}setPixel(i){this.pixel=i;for(let e of this.plates)e.dotMat.uniforms.uPixel.value=i}buildPlate(i,e){let t=new Ui,n=i.radius,s=this.ink.uInk.value>.5,r=s?hi:gi,a=Math.max(1,n/40),o=6*a,l=new Map;for(let L of i.nodes){let P=Math.floor(L.x/o),U=Math.floor(L.z/o),z=l.get(P);z||(z=new Map,l.set(P,z));let H=z.get(U);H?H.push(L):z.set(U,[L])}let h=3.3*a,c=[],p=[];for(let L=1*a;L<=n;L+=1.15*a){let P=Math.round(2*Math.PI*L/(1.05*a)),U=L*7.31%1;for(let z=0;z<P;z++){let H=(z+U)/P*Math.PI*2,N=Math.cos(H)*L,D=Math.sin(H)*L,F=1/0,B=-1,re=Math.floor(N/o),j=Math.floor(D/o);for(let X=re-1;X<=re+1;X++){let W=l.get(X);if(W)for(let V=j-1;V<=j+1;V++){let Q=W.get(V);if(Q)for(let K of Q){let le=K.x-N,ge=K.z-D;if(Math.abs(le)>=F||Math.abs(ge)>=F)continue;let se=Math.hypot(le,ge);se<F&&(F=se,B=K.group)}}}let ae=F<1/0?Math.exp(-(F*F)/(2*h*h)):0;c.push(N,0,D),p.push(B,ae,L/n)}}let u=new Gt;u.setAttribute("position",new bt(c,3)),u.setAttribute("aDot",new bt(p,3));let d=Math.max(1,e.groups.length),m=new xt({uniforms:{uGroupColor:{value:Array.from({length:d},(L,P)=>new Ie(e.groups[P]?.color??i.tone))},uGroupEmph:{value:Array(d).fill(0)},uTone:{value:new Ie(i.tone)},uNeutralColor:{value:new Ie(this.theme.plate.neutral)},uNeutral:{value:0},uLayer:{value:1},uGround:{value:1},uShrink:{value:1},uPixel:{value:this.pixel},uRipple:{value:Array.from({length:Zn},()=>new ut)},uRippleColor:{value:Array.from({length:Zn},()=>new Ie)},uFogNear:this.fog.uFogNear,uFogFar:this.fog.uFogFar,uInk:this.ink.uInk},vertexShader:jM(d),fragmentShader:QM,transparent:!0,depthWrite:!1,blending:r}),v=new cr(u,m);v.frustumCulled=!1,v.renderOrder=-1,t.add(v);let g=i.nodes.some(L=>L.group>=0),f=s||g?this.buildWash(i,e,g?512:1):null;f&&t.add(f.mesh);let{texture:_,aspect:b}=jf(`${i.name}  \xB7  ${i.count}`,{font:this.theme.font,px:64,weight:400,spacing:14});this.textures.push(_);let S=1.35*a,M=n+1.5*a,y=S*b/M,x=Math.PI*.64,w=nb(M,M+S,x+y/2,x-y/2,48),T=new Ji({map:_,color:this.theme.plate.caption,transparent:!0,opacity:.5,depthWrite:!1,blending:r,side:Jt});T.forceSinglePass=!0;let E=new wt(w,T);t.add(E);let I=[];return i.index===e.anchor&&e.groups.forEach((L,P)=>{if(!(e.territories?e.territories.includes(P):i.nodes.some(re=>re.group===P)))return;let U=e.greyNames?this.theme.plate.caption:L.color,z=jf(L.name,{font:this.theme.font,px:72,weight:400,spacing:26});this.textures.push(z.texture);let H=1.55*a,N=new Ji({map:z.texture,color:U,transparent:!0,opacity:.3,depthWrite:!1,blending:r,side:Jt});N.forceSinglePass=!0;let D=new wt(new ki(H*z.aspect,H).deleteAttribute("normal"),N);D.rotation.x=-Math.PI/2;let F=new oi,B=n*.9;F.position.set(Math.cos(L.angle)*B,.02,Math.sin(L.angle)*B),F.add(D),t.add(F),I.push({yaw:F,mat:N,group:P,color:new Ie(U).lerp(new Ie(this.theme.highlight),.2)})}),{index:i.index,root:t,dots:v,dotMat:m,ground:1,wash:f?.mesh??null,washMat:f?.mat??null,engraving:E,engraveMat:T,names:I}}buildWash(i,e,t){let n=i.radius*Ap,s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,t,t),r.globalCompositeOperation="lighter";let a=d=>(d+n)/(2*n)*t,o=i.nodes.length/(Math.PI*i.radius*i.radius),l=.11*Math.min(1.2,Math.max(.18,.0155/Math.max(o,1e-6))),h=new Map;for(let d of i.nodes){if(d.group<0)continue;let m=h.get(d.group);if(!m){let b=new Ie(e.groups[d.group]?.color??i.tone).getHex();m=[1,.66,.26,.06,0].map(S=>`rgba(${b>>16},${b>>8&255},${b&255},${S*l})`),h.set(d.group,m)}let v=a(d.x),g=a(d.z),f=11*(.8+.5*d.weight)/(2*n)*t,_=r.createRadialGradient(v,g,0,v,g,f);for(let b=0;b<m.length;b++)_.addColorStop(b/4,m[b]);r.fillStyle=_,r.fillRect(v-f,g-f,f*2,f*2)}let c=new Ki(s);c.colorSpace=vi,c.minFilter=Et,c.generateMipmaps=!1,this.textures.push(c);let p=new xt({uniforms:{uMap:{value:c},uTone:{value:new Ie(i.tone)},uPaper:this.ink.uPaper,uNeutralColor:{value:new Ie(this.theme.plate.neutral)},uNeutral:{value:0},uLayer:{value:1},uFogNear:this.fog.uFogNear,uFogFar:this.fog.uFogFar,uInk:this.ink.uInk},vertexShader:eb,fragmentShader:tb,transparent:!0,depthWrite:!1,blending:this.ink.uInk.value>.5?hi:gi,side:Jt}),u=new wt(new ki(n*2,n*2),p);return u.rotation.x=-Math.PI/2,u.position.y=-.04,u.frustumCulled=!1,u.renderOrder=-2,{mesh:u,mat:p}}touch(){for(let{textures:i}of this.cache.values())for(let e of i)e.needsUpdate=!0}setPose(i,e){for(let t of this.plates){let n=e[t.index]??1;t.root.position.y=i[t.index]??0,t.root.scale.set(n,1,n),t.dotMat.uniforms.uShrink.value=n}}update(i,e){let t=!1,n=i.neutral,s=this.grey;e.getWorldDirection(this.tmp);let r=Math.atan2(-this.tmp.x,-this.tmp.z),a=Math.min(1,Math.max(0,(-this.tmp.y-.62)/.25));for(let o of this.plates){let l=o.dotMat.uniforms;l.uNeutral.value=n;let h=i.presence?.[o.index]??1;o.root.visible=h>.005;let c=(i.layers[o.index]??1)*h,p=i.ground??1;o.ground+=(p-o.ground)*.12,Math.abs(p-o.ground)<.001?o.ground=p:t=!0,l.uLayer.value=i.layers[o.index]??1,l.uGround.value=o.ground*h;let u=l.uGroupEmph.value;for(let f=0;f<u.length;f++)u[f]=i.groups[f]??0;let d=l.uRipple.value,m=l.uRippleColor.value,v=0;for(let f of i.ripples){if(f.layer!==o.index||v>=Zn)continue;d[v].x=f.x,d[v].y=f.z,d[v].z=f.p,d[v].w=1;let _=Tn(f.color);m[v].setRGB(_[0],_[1],_[2]),v++}for(;v<Zn;v++)d[v].w=0;o.washMat&&(o.washMat.uniforms.uNeutral.value=n,o.washMat.uniforms.uLayer.value=(i.layers[o.index]??1)*h*h);let g=this.ink.uInk.value>.5?1.7:1;o.engraveMat.opacity=Math.min(1,.5*g)*c**1.5*a;for(let f of o.names){f.yaw.rotation.y=r;let _=i.groups[f.group]??0;f.mat.opacity=Math.min(1,(.3+.5*_)*g)*(1-n*.55)*c*a,f.mat.color.copy(f.color).lerp(s,n)}}return t}get cached(){return this.cache.size}dispose(){for(let i of this.cache.values()){for(let e of i.plates)this.group.remove(e.root);Qf(i)}this.cache.clear(),this.plates=[],this.textures=[]}};function nb(i,e,t,n,s){let r=[],a=[],o=[];for(let h=0;h<=s;h++){let c=h/s,p=t+(n-t)*c;if(r.push(Math.cos(p)*i,.02,Math.sin(p)*i,Math.cos(p)*e,.02,Math.sin(p)*e),a.push(c,1,c,0),h<s){let u=h*2;o.push(u,u+1,u+2,u+1,u+3,u+2)}}let l=new Gt;return l.setAttribute("position",new bt(r,3)),l.setAttribute("uv",new bt(a,2)),l.setIndex(o),l}var Hs=.45;function sb(i){try{return new ol({antialias:!1,powerPreference:"high-performance"})}catch(e){let t=new Qn("webgl-unavailable",di(i,"error.webgl-unavailable"));throw t.cause=e,t}}var ep=[];function Ep(i,e,t){let n=t.left+t.right<i*.6,s=t.top+t.bottom<e*.6;return n&&s?t:{left:n?t.left:0,right:n?t.right:0,top:s?t.top:0,bottom:s?t.bottom:0}}function rb(i,e,t){let{left:n,right:s,top:r,bottom:a}=Ep(i,e,t);if(!n&&!s&&!r&&!a)return{offset:null,fitAspect:i/e,fitHeight:1};let o=s-n,l=a-r,h=i+Math.abs(o),c=e+Math.abs(l);return{offset:{fullW:h,fullH:c,x:o>0?o:0,y:l>0?l:0},fitAspect:(i-n-s)/(e-r-a),fitHeight:(e-r-a)/c}}var Cp=22;function Rp(i,e,t=!1){return i<Math.max(t?Cp:14,e)?Math.max(0,i-e):null}function ab(i,e,t,n,s,r=-1){let a=s?Cp:14,o=-1,l=1/0,h=1/0,c=-1;for(let p=0;p<i.length;p++){let u=i[p];if(!u.depth)continue;let d=n.nodes[p];if(!d?.visible||d.alpha<.12)continue;s&&p===r&&(c=p);let m=u.x-e,v=u.y-t,g=Math.max(a,u.radius);if(Math.abs(m)>=g||Math.abs(v)>=g)continue;let f=Rp(Math.sqrt(m*m+v*v),u.radius,s);f!==null&&(f<l||f===l&&u.depth<h)&&(o=p,l=f,h=u.depth)}return l>0&&c>=0?c:o}function ob(i,e,t,n,s,r,a=-1){let o=i[r];if(!o?.depth)return[];let l=Math.max(0,Math.hypot(o.x-e,o.y-t)-o.radius);if(l>0&&s&&r===a)return[];let h=l===0?0:l+(s?4:1.5),c=[];for(let p=0;p<i.length;p++){let u=i[p];if(!u.depth||!n.nodes[p]?.visible||n.nodes[p].alpha<.12)continue;let d=u.x-e,m=u.y-t,v=u.radius+h;if(Math.abs(d)>v||Math.abs(m)>v)continue;let g=Rp(Math.sqrt(d*d+m*m),u.radius,s);g!==null&&g<=h&&c.push({index:p,gap:g,depth:u.depth})}return c.length<2?[]:c.sort((p,u)=>p.gap-u.gap||p.depth-u.depth||p.index-u.index).map(({index:p})=>({index:p,x:i[p].x,y:i[p].y,radius:i[p].radius}))}var lb=class{host;gl;scene=new kn;overlay=new kn;rig;_theme;fog;ink;composer;bloom;passes=[];plates;nodes;marks;edges;drawn=[];labels;labelLimit=160;labelMaxWidth=160;base=null;world=new Float32Array;ends=new Float32Array;items=[];points=[];projected=new Y;itemLooks=[];heights=[];heightGoal=[];scales=[];scaleGoal=[];backdrop;disposed=!1;warmed=!1;platesStale=!1;width=1;height=1;pixel=1;fixedSize;inset={top:0,right:0,bottom:0,left:0};labelInset=this.inset;preview=null;constructor(i,e={}){this.host=i,this.gl=sb(e.locale);let t=this._theme=e.theme??fi;this.fog=FM(t.fog.near,t.fog.far),this.ink=OM(t),this.plates=new ib(t,this.fog,this.ink),this.nodes=new KM(this.fog,this.ink),this.marks=new Jf(this.fog,this.ink,8192),this.edges=new DM(this.fog,this.ink,this.gl.capabilities.isWebGL2?this.gl.capabilities.maxTextureSize:0),this.fixedSize=e.fixedSize,this.pixel=this.fixedSize?.pixel??Math.min(window.devicePixelRatio||1,1.25),this.labels=new Pl(t,8e3,this.pixel),this.backdrop=ip(t),this.gl.outputColorSpace=Ft,this.gl.toneMapping=xi,this.gl.setClearColor(new Ie(t.background),1),this.gl.setPixelRatio(this.pixel),i.appendChild(this.gl.domElement),this.gl.domElement.style.display="block",this.gl.domElement.style.touchAction="none",this.rig=new IM(this.gl.domElement),this.scene.background=this.backdrop,this.scene.add(this.plates.group,this.edges.mesh,this.marks.mesh,this.nodes.mesh),this.overlay.add(this.labels.mesh);let n=new St(1,1,{type:Rt});this.composer=new Tl(this.gl,n);let s=new El(this.scene,this.rig.camera);this.bloom=new Us(new Ee(1,1),.38,.32,1),CM(this.bloom);let r=new Al;this.composer.addPass(s),this.composer.addPass(this.bloom),this.composer.addPass(r),this.passes=[s,this.bloom,r],this.bloom.enabled=t.scheme!=="light"}get theme(){return this._theme}setTheme(i){if(this.disposed)return;this._theme=i,yp(this.ink,i),this.edges.setInk(this.ink),this.marks.setInk(this.ink),this.bloom.enabled=false,this.gl.setClearColor(new Ie(i.background),1),this.backdrop.dispose(),this.backdrop=ip(i),this.scene.background=this.backdrop,this.plates.setTheme(i),this.platesStale=!0,this.overlay.remove(this.labels.mesh);let e=this.labels.capacityOf;this.labels.dispose(),this.labels=new Pl(i,e,this.pixel),this.labels.setResolution(this.width,this.height),this.overlay.add(this.labels.mesh)}warmup(i,e){if(this.warmed||this.base||this.disposed||this.gl.getContext().isContextLost())return;this.warmed=!0,this.reserve(i),this.edges.ensure(e);let t=this.gl,n=t.getRenderTarget(),s=this.rig.camera;try{t.setRenderTarget(this.composer.readBuffer),t.compile(this.scene,s);let r=this.bloom;if(r.enabled&&r.separableBlurMaterials){let a=new kn,o=[r.materialHighPassFilter,...r.separableBlurMaterials,r.compositeMaterial,r.blendMaterial];a.add(new wt(this.nodes.mesh.geometry,o.filter(Boolean))),t.compile(a,s)}t.setRenderTarget(null),t.compile(this.overlay,s),t.getContext().flush()}finally{t.setRenderTarget(n)}}reserve(i){i*2>this.labels.capacityOf&&(this.overlay.remove(this.labels.mesh),this.labels.dispose(),this.labels=new Pl(this.theme,i*2+512,this.pixel),this.labels.setResolution(this.width,this.height),this.overlay.add(this.labels.mesh)),i*4>this.marks.capacity&&(this.scene.remove(this.marks.mesh),this.marks.dispose(),this.marks=new Jf(this.fog,this.ink,i*4+512),this.scene.add(this.marks.mesh))}setBase(i){if(!this.disposed){this.base=i,this.reserve(i.nodes.length),this.nodes.build(i.nodes),this.plates.build(i.plates,this.pixel),this.platesStale=!1,this.world=new Float32Array(i.nodes.length*3),this.items=[],this.points=i.nodes.map(()=>({x:0,y:0,radius:0,depth:0})),this.itemLooks=[];for(let e=0;e<i.nodes.length*2;e++)this.itemLooks.push({text:"",color:"#ffffff",alpha:0,size:12,weight:400,strike:!1,priority:0}),this.items.push({look:this.itemLooks[e],point:this.points[e>>1],parent:e%2==1?e-1:-1,alpha:0});this.labels.resetFades(),this.heights.length!==i.layers&&(this.setLayout(null,1),this.heights=[...this.heightGoal],this.scales=[...this.scaleGoal])}}setLayout(i,e,t=null){if(t){this.heightGoal=[...t.heights],this.scaleGoal=[...t.scales],this.scales.length!==this.scaleGoal.length&&(this.scales=[...this.scaleGoal]);return}let n=this.base?.layers??0,s=Array(n).fill(0),r=this.base?Math.max(...this.base.plates.plates.map(l=>l.radius)):30,a=Math.max(1,r/30)**.6;for(let l=n-2;l>=0;l--){let h=20*e*a;i!==null&&(h*=l===i||l+1===i?1.3:.42),s[l]=s[l+1]+h}let o=(s[0]+s[n-1])/2;this.heightGoal=s.map(l=>l-o),this.scaleGoal=s.map(()=>1),this.scales.length!==n&&(this.scales=[...this.scaleGoal])}goalScale(i){return this.scaleGoal[i]??1}layerY(i){return this.heights[i]??0}goalY(i){return this.heightGoal[i]??this.heights[i]??0}setInset(i){let e=this.inset;(e.top!==i.top||e.right!==i.right||e.bottom!==i.bottom||e.left!==i.left)&&(this.inset={...i},this.resize(!0))}resize(i=!1){if(this.disposed)return;let e=this.fixedSize?.width??Math.max(1,this.host.clientWidth),t=this.fixedSize?.height??Math.max(1,this.host.clientHeight),n=this.fixedSize?.pixel??Math.min(window.devicePixelRatio||1,1.25);if(n!==this.pixel){this.pixel=n,this.gl.setPixelRatio(n),this.plates.setPixel(n),this.overlay.remove(this.labels.mesh);let a=this.labels.capacityOf;this.labels.dispose(),this.labels=new Pl(this.theme,a,n),this.overlay.add(this.labels.mesh),this.width=0}if(e!==this.width||t!==this.height)this.width=e,this.height=t,this.gl.setSize(e,t,!1),this.gl.domElement.style.width=`${e}px`,this.gl.domElement.style.height=`${t}px`,this.composer.setPixelRatio(this.pixel),this.composer.setSize(e,t),this.bloom.resolution.set(e,t),this.edges.setResolution(e,t),this.labels.setResolution(e,t);else if(!i)return;this.rig.resize(e,t);let s=this.rig.camera;this.labelInset=Ep(e,t,this.inset);let r=rb(e,t,this.labelInset);r.offset?(s.aspect=r.offset.fullW/r.offset.fullH,s.setViewOffset(r.offset.fullW,r.offset.fullH,r.offset.x,r.offset.y,e,t)):s.clearViewOffset(),this.rig.fitAspect=r.fitAspect,this.rig.fitHeight=r.fitHeight}frame(i,e,t){let n=this.base;if(!n||this.disposed||this.gl.getContext().isContextLost())return;this.resize(),this.platesStale&&=(this.plates.build(n.plates,this.pixel),!1);let s=!1,r=Math.min(1,e*4);for(let f=0;f<this.heights.length;f++){let _=this.heightGoal[f]??0,b=this.scaleGoal[f]??1;this.heights[f]+=(_-this.heights[f])*r,this.scales[f]+=(b-this.scales[f])*r,Math.abs(_-this.heights[f])<.001&&Math.abs(b-this.scales[f])<1e-5?(this.heights[f]=_,this.scales[f]=b):s=!0}this.plates.setPose(this.heights,this.scales),this.plates.group.visible=!i.flat;let a=i.flat?ep:this.scales,o=i.flat?ep:this.heights,l=this.world;for(let f=0;f<n.nodes.length;f++){let _=i.nodes[f];if(!_)continue;let b=a[_.layer]??1;l[f*3]=_.x*b,l[f*3+1]=(o[_.layer]??0)+_.lift+Hs,l[f*3+2]=_.z*b}let h=this.drawn;h.length=0;for(let f of i.edges)h.push(f);for(let f of i.extra.bridges)h.push(f);for(let f of i.extra.path)h.push(f);for(let f of i.extra.marks)h.push(f);this.ends.length<h.length*6&&(this.ends=new Float32Array(h.length*6+600));for(let f=0;f<h.length;f++){let _=h[f],b=a[_.a.layer]??1,S=a[_.b.layer]??1;this.ends[f*6]=_.a.x*b,this.ends[f*6+1]=(o[_.a.layer]??0)+_.a.lift+Hs,this.ends[f*6+2]=_.a.z*b,this.ends[f*6+3]=_.b.x*S,this.ends[f*6+4]=(o[_.b.layer]??0)+_.b.lift+Hs,this.ends[f*6+5]=_.b.z*S}this.rig.update(e,!i.flat),this.rig.camera.updateMatrixWorld();let c=this.rig.camera.position.distanceTo(this.rig.controls.target);UM(this.fog,c,this._theme.fog);let p=!i.flat&&this.plates.update(i,this.rig.camera);this.nodes.update(n.nodes,i.nodes,l,this.height,a);let u=this.edges.update(h,this.ends,t,this.gl);this.marks.begin();let d=this.rig.camera,m=d.projectionMatrix.elements[5]*this.height*.5,v=this._theme.scheme==="light";for(let f=0;f<n.nodes.length;f++){let _=i.nodes[f],b=this.points[f];if(b.depth=0,!_||!_.visible)continue;let S=XM(n.nodes[f])*Math.max(_.scale,1e-4)*wp(a[_.layer]??1),M=l[f*3],y=l[f*3+1],x=l[f*3+2];if(_.alpha>0&&_.scale>0&&S>0){let w=this.projected.set(M,y,x).applyMatrix4(d.matrixWorldInverse),T=-w.z;w.applyMatrix4(d.projectionMatrix),T>0&&w.z>=-1&&w.z<=1&&(b.x=(w.x*.5+.5)*this.width,b.y=(.5-w.y*.5)*this.height,b.radius=$M(S*m/T,v),b.x>=-b.radius&&b.x<=this.width+b.radius&&b.y>=-b.radius&&b.y<=this.height+b.radius&&(b.depth=T))}_.halo&&this.marks.push(M,y,x,S*_.halo.size*2,_.halo.color,_.halo.alpha*_.alpha,Il.halo),_.ring&&this.marks.push(M,y,x,S*2*1.75,_.ring.color,_.ring.alpha*_.alpha,Il.ring),_.ghost&&this.marks.push(M,y,x,S*2*1.5,_.color,Math.min(1,_.alpha*1.4),Il.ghost),_.pulse>0&&_.pulse<1&&this.marks.push(M,y,x,S*2*5,_.ring?.color??_.color,_.alpha,Il.pulse,_.pulse)}this.marks.end();for(let f=0;f<n.nodes.length;f++){let _=i.nodes[f],b=this.items[f*2],S=this.items[f*2+1],M=!!_&&_.visible;b.alpha=S.alpha=M?_.alpha:0,tp(this.itemLooks[f*2],M?_.label:null),tp(this.itemLooks[f*2+1],M?_.label2:null),b.tail=M&&_.label&&_.badge?`  ${_.badge}`:""}let g=this.labels.update(this.items,this.width,this.height,e,c,this.labelLimit,this.labelMaxWidth,this.labelInset);if(this.composer.render(e),this.preview){let{target:f,x:_,y:b,zoom:S}=this.preview;this.preview=null;let M=this.gl.domElement,y=f.getContext("2d");if(y){let x=M.width/this.width,w=M.height/this.height;f.width=Math.round(f.clientWidth*x),f.height=Math.round(f.clientHeight*w);let T=f.width/S,E=f.height/S;T&&E&&y.drawImage(M,_*x-T/2,b*w-E/2,T,E,0,0,f.width,f.height)}}return this.labels.upload(this.gl),this.gl.autoClear=!1,this.gl.clearDepth(),this.gl.render(this.overlay,this.rig.camera),this.gl.autoClear=!0,s||this.rig.flying||p||g||u}pick(i,e,t,n=!1){if(!this.base||this.disposed)return-1;let s=n?this.labels.pick(i,e):-1;return ab(this.points,i,e,t,n,s>>1)}overlaps(i,e,t,n,s){let r=n?this.labels.pick(i,e):-1;return ob(this.points,i,e,t,n,s,r>>1)}restore(){this.disposed||(this.warmed=!1,this.gl.setClearColor(new Ie(this.theme.background),1),this.backdrop.needsUpdate=!0,this.plates.touch(),this.edges.touch(),this.labels.touch(),this.width=0,this.resize())}dispose(){if(!this.disposed){this.disposed=!0,this.plates.dispose(),this.nodes.dispose(),this.marks.dispose(),this.edges.dispose(),this.backdrop.dispose(),this.labels.dispose(),this.rig.dispose();for(let i of this.passes)i.dispose();this.composer.dispose(),this.gl.dispose(),this.gl.forceContextLoss(),this.gl.domElement.remove()}}};function tp(i,e){e?(i.text=e.text,i.full=e.full,i.color=e.color,i.alpha=e.alpha,i.size=e.size,i.weight=e.weight,i.strike=e.strike,i.priority=e.priority,i.mono=e.mono):i.alpha=0}function ip(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=t.createRadialGradient(128,128,0,128,128,192);n.addColorStop(0,i.backdrop.center),n.addColorStop(.6,i.backdrop.mid),n.addColorStop(1,i.backdrop.edge),t.fillStyle=n,t.fillRect(0,0,256,256);let s=new Ki(e);return s.colorSpace=Ft,s}var Pp=class extends Error{constructor(){super("layout cancelled"),this.name="LayoutCancelled"}},hb=()=>typeof Worker=="function";function cb(i){return{groups:i.groups.map(e=>({id:e.id,name:"",color:"",...e.grouping===void 0?{}:{grouping:e.grouping}})),layers:i.layers.map(e=>({id:e.id,name:"",...e.grouping===void 0?{}:{grouping:e.grouping},nodes:e.nodes.map(t=>{let n={id:t.id,label:""};return t.group!==void 0&&(n.group=t.group),t.parent!==void 0&&(n.parent=t.parent),t.importance!==void 0&&(n.importance=t.importance),t.weight!==void 0&&(n.weight=t.weight),n}),edges:(e.edges??[]).map(t=>({id:t.id,source:t.source,target:t.target}))})),links:i.links.map(e=>{let t={id:e.id,source:e.source,target:e.target};return e.type!==void 0&&(t.type=e.type),e.weight!==void 0&&(t.weight=e.weight),e.primary&&(t.primary=!0),t})}}var ub=class{worker=null;next=0;waiting=new Map;broken=!1;get available(){return!this.broken&&hb()}run(i,e){return new Promise((t,n)=>{let s;try{s=this.spawn()}catch(a){return this.broken=!0,n(a)}let r=++this.next;this.waiting.set(r,{resolve:t,reject:n});try{s.postMessage({id:r,data:cb(i),opts:{...e}})}catch(a){this.waiting.delete(r),n(a)}})}cancel(){this.worker?.terminate(),this.worker=null,this.fail(new Pp)}fail(i){let e=[...this.waiting.values()];this.waiting.clear();for(let t of e)t.reject(i)}spawn(){if(this.worker)return this.worker;let i=new Worker(new URL("../layout/worker.js",rS.url),{type:"module",name:"kgstrata-layout"});return i.onmessage=e=>{let t=this.waiting.get(e.data.id);t&&(this.waiting.delete(e.data.id),"layout"in e.data?t.resolve(e.data.layout):t.reject(Error(e.data.error)))},i.onerror=e=>{e.preventDefault?.(),this.broken=!0,this.worker?.terminate(),this.worker=null,this.fail(Error(`layout worker failed: ${e.message||"could not load"}`))},i.onmessageerror=()=>this.fail(Error("layout worker: message could not be read")),this.worker=i,i}},Kn=i=>i.active?.mode.model??i.model,rn=i=>Kn(i)?.data.layers??[],Wt=i=>i.hidden.indexes(rn(i)),Wc=(i,e)=>e==null?-1:rn(i).findIndex(t=>t.id===e);function ea(i,e,t=i.model){return!e||!t?-1:t.index.get(e)??t.index.get(t.data.folded?.[e]??"")??-1}function jn(i){i.overlap&&(i.overlap=void 0,i.renderer.preview=null,i.events.emit("overlap",null))}function $e(i,e,t){i.overlap&&e!=="tick"&&e!=="hover"&&e!=="overlap"&&jn(i),e!=="tick"&&i.invalidate(),i.events.emit(e,t)}function Ip(i,e,t,n){if(e==="tick"&&n?.passive)return i.passive.on(e,t);e==="tick"&&i.invalidate();let s=i.events.on(e,t);return e==="overlap"?()=>{s(),i.events.has("overlap")||jn(i)}:s}function db(i,e,t){let{theme:n}=i,s=n.scheme==="light"?ua:fi,r=n.highlight,a=[...new Set([n.accent,n.palette[1],n.palette[4],...s.palette])].filter(v=>v&&v!==r).slice(0,t.length),o=new Map,l=new Map;function h(v,g,f){let _=v.get(g)??[];return _.push(f),v.set(g,_),_}let c=t.map((v,g)=>{let f=e,_=[{node:h(o,f,g),edge:[]}];for(let b of v){let{s:S,t:M}=i.base.edges[b];f=S===f?M:S,_.push({node:h(o,f,g),edge:h(l,b,g)})}return _}),p=v=>[...v.values()].filter(g=>g.length>1).length,u={colors:a,sharedColor:r,steps:c,sharedNodes:p(o),sharedEdges:p(l)},d=new Map;for(let v of l.keys()){let{s:g,t:f}=i.base.edges[v],_=g<f?g+","+f:f+","+g,b=d.get(_)??[];b.push(v),d.set(_,b)}let m=new Map;for(let v of d.values())v.length>1&&v.forEach((g,f)=>{let{s:_,t:b}=i.base.edges[g];m.set(g,(f-(v.length-1)/2)*(_<b?14:-14))});return{nodes:o,edges:l,bends:m,color:v=>v.length>1?r:a[v[0]],summary:u}}var fb=class{ids;presence=[];constructor(i=[]){this.ids=new Set(i)}has(i){return this.ids.has(i)}indexes(i){let e=new Set;return i.forEach((t,n)=>this.ids.has(t.id)&&e.add(n)),e}list(i){return[...this.ids].filter(e=>i.some(t=>t.id===e))}keepOne(i,e){i.length>0&&i.every(t=>this.ids.has(t.id))&&this.ids.delete(i[Math.max(0,e)].id)}set(i,e,t){let n=i.findIndex(s=>s.id===e);if(n<0)return"unknown";if(t===!this.ids.has(e))return"same";if(t)this.ids.delete(e);else{if(!i.some((s,r)=>r!==n&&!this.ids.has(s.id)))return"last";this.ids.add(e)}return"changed"}resetPresence(i){this.presence=i.map(e=>+!this.ids.has(e.id))}fade(i,e,t,n,s){this.presence.length!==e.length&&this.resetPresence(e);let r=e.map(a=>+!this.ids.has(a.id));return zf(i,this.presence,r,t,n,s)}};function pb(i,e,t,n,s){let r=i.map((l,h)=>h).filter(l=>!e.has(l)),a=wc({radii:r.map(l=>i[l]),mix:r.map(l=>t[l]??0),secondaryScale:n,spread:s}),o={scales:i.map(()=>1),levels:i.map(()=>0),sides:i.map(()=>1),heights:i.map(()=>0),tightness:a.tightness};r.forEach((l,h)=>{o.scales[l]=a.scales[h],o.levels[l]=a.levels[h],o.sides[l]=a.sides[h],o.heights[l]=a.heights[h]});for(let l of e){let h=[r.filter(c=>c<l).pop(),r.find(c=>c>l)].filter(c=>c!==void 0);h.length!==0&&(o.heights[l]=h.reduce((c,p)=>c+o.heights[p],0)/h.length,o.scales[l]=Math.min(...h.map(c=>o.scales[c])))}return o}function mb(i,e){let t=i.edges.filter(n=>n.kind==="cross").map(n=>[n.s,n.t]);return Sc(i.nodes.map(n=>n.layer),t,e)}function Ut(i){let e=Kn(i),t=i.hero.mix;if(i.overlay||!t||!e){i.state.stage=null,i.state.bridges=i.overlay?i.state.bridges:[],i.renderer.setLayout(i.overlay?null:i.state.focusLayer,i.overlay?.03:i.spread,null);return}let n=Wt(i),s=pb(e.renderer.plates.plates.map(r=>r.radius),n,t,i.secondaryScale,i.spread);i.state.stage=s,i.renderer.setLayout(null,i.spread,s),!i.active&&i.model&&(i.state.bridges=mb(i.model.base,n))}function kc(i){return rn(i).map(e=>({id:e.id,name:e.name,visible:!i.hidden.has(e.id),count:e.nodes.reduce((t,n)=>n.parent===void 0?t+1:t,0)}))}function gb(i,e,t){let n=(i??20)*t.goalScale(e),s=t.goalY(e);return[[n,s,0],[-n,s,0],[0,s,n],[0,s,-n]]}function xb(i,e,t){return i.flatMap((n,s)=>e.has(s)?[]:[{radius:n*t.goalScale(s),y:t.goalY(s)}])}function vb(i,e,t=1,n=1){return{pos:[0,e+i*6.2/(n*Math.min(1,t)),.01],target:[0,e,0],fov:21}}function Lp(i,e){return i.map(t=>{let n=e.goalScale(t.layer);return[t.x*n,e.goalY(t.layer)+Hs,t.z*n]})}function Np(i,e,t){let n=[];for(let s of e){let r=i.base.nodes[t(s)],a=r&&i.layout.nodes.get(r.id);a&&n.push({layer:r.layer,x:a.x,z:a.z})}return n}var _b={padX:.05,padTop:.12,padBottom:.05},yb={elevation:.72,margin:1.02};function Hl(i){return i==="overview"||i==="top"}function Ol(i){let{framing:e,overlay:t}=i,{camera:{position:n,fov:s},controls:{target:r}}=i.renderer.rig,a=[n.x,n.y,n.z],o=[r.x,r.y,r.z];return l=>{i.framing=e,i.overlay=t,Ut(i),Hl(e)?an(i,e,l):i.renderer.rig.fly({pos:a,target:o,fov:s},l)}}function Xc(i){i.overlay&&(i.overlay=!1,Ut(i))}function an(i,e,t,n){let s=i.renderer,r=(Kn(i)?.renderer.plates.plates??[]).map(a=>a.radius);if(r.length)if(i.invalidate(),i.framing=e==="layer"?"manual":e,e!=="top"&&Xc(i),e==="overview")s.rig.frame(xb(r,Wt(i),s),{..._b,elevation:i.hero.hero>=0?.5:.55,duration:t});else{if(e==="top")return Mb(i,r,t);n!==void 0&&s.rig.fit(gb(r[n],n,s),{...yb,duration:t})}}function Mb(i,e,t){let n=i.renderer,s=Kn(i),r=s?.renderer.anchor??0,a=Math.max(...e),o=(s?.data.layers.length??0)>=2;o?(i.state.focusLayer!==null&&(i.state.focusLayer=null,$e(i,"focus",null)),i.overlay||(i.overlay=!0,Ut(i))):!i.active&&i.state.focusLayer!==r&&(i.state.focusLayer=r,n.setLayout(r,i.spread),$e(i,"focus",s?.data.layers[r]?.id??null)),n.rig.fly(vb(a,o?0:n.goalY(r),n.rig.fitAspect,n.rig.fitHeight),t)}function zc(i,e,t){i.disposed||(i.invalidate(),i.framing="plugin",Xc(i),i.renderer.rig.fit(Lp(e,i.renderer),t))}function bb(i,e,t,n){i.rig.fit(e.map(([s,r])=>[s,Hs,r]),{azimuth:0,elevation:1.55,margin:Math.max(n,e.length<3?1.85:1.24),duration:t})}function Sb(i,e,t,n){i.framing="plugin",Xc(i),bb(i.renderer,e,t,n),i.invalidate()}function np(i,e=1.3){i.disposed||i.framing!=="overview"&&i.framing!=="plugin"||an(i,"overview",e)}function Pn(i,e){let t=i.model;if(!t)return;if(i.subgraph?.result.picking)return an(i,"overview",e);let n=i.state.scope?.overlay,s=i.subgraph?.result.nodes??(n?Array.from(n.nodes.keys(),h=>t.base.nodes[h].id):i.exploration?.result.nodes.map(h=>h.id));if(!s?.length)return;let r=i.renderer.height*i.renderer.rig.fitHeight,a=n?350:i.state.scope?.plane?314:i.state.scope?.path?304:i.subgraph?294:0,o=a?Math.max(1.12,Math.min(2.1,a/r)):1.12,l=i.subgraph?.result.placement;if(l?.mode==="free")return Sb(i,l.positions,e,o);zc(i,Np(t,s,h=>t.index.get(h)),{duration:e,elevation:.58,margin:s.length===1?2.6:o})}function _i(i,e=0){let t=i.subgraph??i.exploration;if(!t||i.disposed)return;let n=i.subgraph?"subgraph":"explore";i.subgraph=void 0,i.exploration=void 0,i.state.scope=void 0,t.restore(e),$e(i,n,null)}function wb(i,e,t,n,s){let r=[],a=i.base.edges,o=new Uint8Array(n.length),l=[],h=[e],c=[0],p=n[e]-1,u=Math.max(1e5,a.length*8);for(;p>=0&&p<n.length;){let d=1/0;for(o[e]=1;h.length;){let m=h.length-1,v=h[m];if(v===t){if(m===p&&r.push(l.slice()),r.length===3)return{routes:r,limited:!1}}else if(c[m]<i.incident[v].length){if(--u<0)return{routes:r,limited:!0};let g=i.incident[v][c[m]++],f=a[g],_=f.s===v?f.t:f.s;if(o[_]||!n[_]||!s(g,v))continue;let b=m+n[_];if(b>p){d=Math.min(d,b);continue}o[_]=1,h.push(_),c.push(0),l.push(g);continue}o[v]=0,h.pop(),c.pop(),l.pop()}p=d,h.push(e),c.push(0)}return{routes:r,limited:!1}}function Nl(i,e,t={}){let n=i.exploration,s=i.model;if(!n||!s||!Number.isInteger(e)||!n.routes[e])return null;let r=n.result,a=t.compare??!!r.comparison;if(a&&n.routes.length<2)return null;a&&(n.overlay??=db(s,i.state.selected,n.routes));let o=a?n.overlay:void 0,l=r.paths[e],h=n.result={...r,nodes:l,pathIndex:e,comparison:o?.summary},c=o&&r.comparison&&i.state.scope?.rank,p=c??new Int32Array(s.base.nodes.length);if(c)for(let u of r.nodes)p[s.index.get(u.id)]=0;return l.forEach((u,d)=>{p[s.index.get(u.id)]=d+1}),i.state.scope={rank:p,path:new Set(n.routes[e]),overlay:o},!t.refresh&&!c&&Pn(i,i.reducedMotion?0:.45),$e(i,"explore",h),h}function Dp(i,e,t,n,s,r){let a=s===null?void 0:i.index.get(s),{nodes:o,edges:l}=i.base;if(e.has(o[t].layer)||s!==null&&(a===void 0||e.has(o[a].layer)))return null;let h=r.types&&new Set(r.types),c=r.direction??"both",p=r.containment??!h,u={direction:c,types:h&&[...h],containment:p},d=(x,w)=>{if(c!=="both"&&l[x].s===w!=(c==="outgoing"))return!1;let T=i.edgeSpec[x];return T?!h||h.has(T.type??null):p},m=[a??t],v=new Map,g=new Int32Array(o.length);g[m[0]]=1;for(let x=0;x<m.length;x++){let w=m[x];if(n!==null&&g[w]>n)break;if(n||w!==t)for(let T of i.incident[w]){let E=l[T],I=E.s===w?E.t:E.s;g[I]||e.has(o[I].layer)||!d(T,n?w:I)||(g[I]=g[w]+1,n&&v.set(I,T),m.push(I))}}let f=(x,w,T)=>{let E=o[x],I=T===void 0?null:i.edgeSpec[T];return{id:E.id,label:i.specs[x].label,layerName:i.data.layers[E.layer].name,color:i.groupColors[E.group]??i.theme.ungrouped,distance:w,via:T===void 0?null:{kind:l[T].kind,id:I?.id,type:I?.type,label:I?.label??I?.type,reversed:l[T].s===x}}},{routes:_,limited:b}=a===void 0?{routes:[],limited:!1}:wb(i,t,a,g,d),S=_.map(x=>{let w=t,T=[f(t,0)];for(let E of x)w=l[E].s===w?l[E].t:l[E].s,T.push(f(w,T.length,E));return T}),M={source:o[t].id,hops:n,target:s,filter:u,paths:S,pathIndex:-1,limited:b,nodes:n?m.map(x=>f(x,g[x]-1,v.get(x))):[]},y=n&&(h||!p||c!=="both")?new Set:void 0;if(y)for(let x of m)for(let w of i.incident[x]){let T=l[w],E=T.s===x?T.t:T.s;g[E]&&(c==="both"||g[E]>g[x])&&d(w,x)&&y.add(w)}return{result:M,routes:_,rank:g,allowed:y}}function Nc(i,e,t,n={},s=!1){let r=i.model,a=i.state.selected;if(!r||i.active||i.disposed||a<0)return null;let o=Dp(r,Wt(i),a,e,t,n);if(!o)return null;let{result:l,routes:h,rank:c,allowed:p}=o;i.subgraph&&_i(i);let u=i.exploration?.restore??Ol(i),d=i.exploration?.result;if(s&&d?.comparison){let f=i.exploration.routes.map(_=>h.findIndex(b=>b.length===_.length&&b.every((S,M)=>S===_[M])));if(f.length===h.length&&!f.includes(-1)){l.paths=f.map(b=>l.paths[b]);let _=f.map(b=>h[b]);h.splice(0,h.length,..._)}}let m=s?d?.pathIndex??0:0,v=h.length>1&&d?.target===t&&!!d.comparison;if(i.exploration={result:l,restore:u,routes:h},h.length)return Nl(i,h[m]?m:0,{refresh:s,compare:v});i.state.scope=e?{rank:c,path:null,allowed:p}:void 0;let g=i.reducedMotion?0:.45;return s||(e?Pn(i,g):i.framing!=="top"&&an(i,"overview",g)),$e(i,"explore",l),l}var Bs=i=>typeof i=="string",Dc=i=>i===null||Bs(i);function jr(i,e){if(!Array.isArray(i))return!1;for(let t of i)if(!e(t))return!1;return!0}function Fp(i){if(!i||typeof i!="object")return!1;let{version:e,source:t,target:n,filter:s,expanded:r,hidden:a,paths:o,active:l}=i;return e===1&&Bs(t)&&Bs(n)&&jr(r,Bs)&&jr(a,Bs)&&!!s&&["both","outgoing","incoming"].includes(s.direction)&&typeof s.containment=="boolean"&&(s.types===void 0||jr(s.types,Dc))&&Array.isArray(o)&&o.length>0&&o.length<=3&&Number.isInteger(l)&&l>=0&&l<o.length&&jr(o,h=>jr(h,c=>Array.isArray(c)&&c.length===4&&Bs(c[0])&&Dc(c[1])&&Dc(c[2])&&typeof c[3]=="boolean"))}function Gc(i){return i.slice(1).map(({id:e,via:t})=>[e,t.id??null,t.type??null,t.reversed])}function Tb(i){let e=i.exploration?.result;if(!e||e.target===null||e.pathIndex<0||!i.model)return null;let{direction:t="both",types:n,containment:s=!n}=e.filter;return{version:1,source:e.source,target:e.target,filter:{direction:t,types:n?.slice(),containment:s},hidden:i.hidden.list(i.model.data.layers).sort(),expanded:i.expansion.expanded.sort(),paths:e.comparison?e.paths.map(Gc):[Gc(e.nodes)],active:e.comparison?e.pathIndex:0}}function Up(i,e){let t=i.model;if(!t||i.active||i.disposed||e.hidden.length>=t.data.layers.length||e.expanded.length>(i.expansion.normal?.nodes.length??0))return null;let n=new Set;for(let a of e.hidden){let o=t.data.layers.findIndex(l=>l.id===a);if(o<0)return null;n.add(o)}let s=new Set(e.expanded),r=i.expansion.expanded;if(s.size!==r.length||r.some(a=>!s.has(a))){let a=new Set(i.expansion.normal?.nodes.map(l=>l.parent));if(e.expanded.some(l=>!a.has(l)))return null;let o=i.expansion.graph([...s]);if(!o)return null;t=mc(o.data,o.layout,i.theme,i.colorBy)}return{m:t,hidden:n}}function Ab(i,e){let t=Up(i,e);if(!t)return null;let{m:n,hidden:s}=t,r=n.index.get(e.source);if(r===void 0)return null;let a=Dp(n,s,r,null,e.target,e.filter);if(!a)return null;let{result:o,routes:l}=a,h=o.paths.map(p=>JSON.stringify(Gc(p))),c=e.paths.map(p=>h.indexOf(JSON.stringify(p)));return c.includes(-1)||new Set(c).size!==c.length?null:c.length===1?{model:n,result:o,routes:l,index:c[0],compare:!1}:c.length===l.length?{model:n,result:{...o,paths:c.map(p=>o.paths[p])},routes:c.map(p=>l[p]),index:e.active,compare:!0}:null}function Eb(i,e,t,n){let s=new Map,r=e.map((N,D)=>{let F=i.index.get(N),B=i.base.nodes[F].layer,re=s.get(B)??[];re.push(F),s.set(B,re);let j=i.layout.nodes.get(N),[ae,X]=n?.[D]??[j.x,j.z];return{i:F,x:ae,z:X,layer:B}}),a=[...s.keys()].sort((N,D)=>N-D),o=t.right-t.left,l=t.bottom-t.top,h=t.left+o/2,c=t.top+l/2,p=1/0,u=-1/0,d=1/0,m=-1/0;for(let{x:N,z:D}of r)p=Math.min(p,N),u=Math.max(u,N),d=Math.min(d,D),m=Math.max(m,D);for(let N of r)N.x-=(p+u)/2,N.z-=(d+m)/2;let v=new Map;if(n){let N=Math.min((o-100)/Math.max(1,u-p),(l-72)/Math.max(1,m-d));for(let{i:D,x:F,z:B}of r)v.set(D,{i:D,x:h+F*N,y:c+B*N});return{points:v,plates:[]}}let g=a.reduce((N,D)=>Math.max(N,s.get(D).length),1),f=a.map(N=>.44+.56*Math.sqrt(s.get(N).length/g)),_=l/f.reduce((N,D)=>N+D,0),b=o*.45,S=Math.min(b*.66,_*.432),M=Math.asin(S/b),y=t.top,x=a.map((N,D)=>{let F=f[D],B=y+F*_/2;return y+=F*_,{layer:N,x:h,y:B,rx:b*F,ry:S*F,members:s.get(N)}}),w=new Map(x.map(N=>[N.layer,N])),T=0,E=0,I=0,L=0;for(let N of r)T=Math.max(T,Math.hypot(N.x,N.z)),E+=N.x*N.x,I+=N.x*N.z,L+=N.z*N.z;let P=-Math.atan2(2*I,E-L)/2,U=T?b*.83/T:1,z=new _n(-o/2,o/2,l/2,-l/2,1,5e3);z.position.setFromSphericalCoords(2e3,Math.PI/2-M,P),z.lookAt(0,0,0),z.updateMatrixWorld();let H=new Y;for(let{i:N,x:D,z:F,layer:B}of r){let re=(c-w.get(B).y)/Math.cos(M);H.set(D*U,re,F*U).project(z),v.set(N,{i:N,x:h+H.x*o/2,y:c-H.y*l/2})}if(v.size>4){let N=[...v.values()].sort((D,F)=>D.x-F.x);for(let D=0;D<N.length;){let F=D+1;for(;F<N.length&&N[F].x-N[D].x<1;)F++;let B=h+((D+F-1)/(N.length-1)-1)*b*.84;for(;D<F;D++)N[D].x=.26*N[D].x+.74*B}}for(let N of x){let D=N.members.map(B=>v.get(B));for(let B of D)B.x=h+(B.x-h)*N.rx/b,B.y=N.y+(B.y-N.y)*N.ry/S;let F=Math.min(38,Math.sqrt(N.rx*N.ry/D.length)*.6,N.ry*.45);D.length>1&&D.length<=1200&&Wr(D).stop().force("x",Xr(B=>B.x).strength(.15)).force("y",qr(B=>B.y).strength(.15)).force("collision",Hr(F).iterations(2)).tick(18);for(let B of D){let re=Math.max(1,Math.hypot((B.x-h)/N.rx,(B.y-N.y)/N.ry)/.89);B.x=h+(B.x-h)/re,B.y=N.y+(B.y-N.y)/re}}return{points:v,plates:x}}function ia(i,e,t){return bp(e,"",t,n=>i.measureText(n).width)}function Cb(i,e,t,n,s,r,a){i.save(),i.strokeStyle=i.fillStyle=r;for(let l of[1,.98,.75,.5,.25])i.beginPath(),i.ellipse(e,t,n*l,s*l,0,0,Math.PI*2),l===1&&(i.globalAlpha=a?.047:.085,i.fill()),i.globalAlpha=l===1?.62:l===.98?.31:.13,i.lineWidth=l===1?1.1:.7,i.stroke();i.beginPath(),i.ellipse(e,t+6,n,s,0,0,Math.PI),i.ellipse(e,t,n,s,0,Math.PI,0,!0),i.closePath(),i.globalAlpha=a?.15:.18,i.fill(),i.globalAlpha=.4,i.stroke();let o=Math.min(30,Math.ceil(s/6.5));i.globalAlpha=a?.46:.56;for(let l=1;l<=o;l++){let h=l/(o+1),c=Math.ceil(Math.PI*n*h/5);for(let p=0;p<c;p++){let u=Math.PI*2*(p+l*.5)/c,d=1.6*Math.sqrt(Math.hypot(Math.sin(u),s/n*Math.cos(u)));i.fillRect(e+n*h*Math.cos(u)-d/2,t+s*h*Math.sin(u)-d/2,d,d)}}i.restore()}function Rb(i,e,t){if(i.beginPath(),e==="bead")i.arc(0,0,t,0,Math.PI*2);else if(e==="octa")i.moveTo(0,-t*1.25),i.lineTo(t*1.25,0),i.lineTo(0,t*1.25),i.lineTo(-t*1.25,0),i.closePath();else if(e==="prism"){for(let n=0;n<6;n++){let s=Math.PI*n/3;i.lineTo(t*1.1*Math.cos(s),t*1.1*Math.sin(s))}i.closePath()}else if(e==="page"){i.moveTo(0,-t*1.5);for(let n=0;n<4;n++)i.quadraticCurveTo(t*.22,-t*.22,t*1.5,0),i.rotate(Math.PI/2);i.closePath()}else i.roundRect(-t*1.32,-t*.72,t*2.64,t*1.44,t*.12)}function sp(i,e,t,n,s){let r=e.model,a=e.state.scope,{theme:o}=e,{overlay:l,path:h,colors:c}=a,p=o.scheme==="light",u=new Set(e.subgraph?.result.roots),{points:d,plates:m}=Eb(r,t,n,s);i.save(),i.textBaseline="middle";for(let[S,M]of m.entries()){let y=M.layer===r.renderer.anchor?o.tone.primary:o.tone.aligned;Cb(i,M.x,M.y,M.rx,M.ry,y,p);let x=M.y;i.font="600 12px "+o.mono,i.fillStyle=o.accent,i.fillText(String(S+1).padStart(2,"0"),40,x-13),i.fillStyle=o.line,i.globalAlpha=.55,i.fillRect(64,x-13,M.x-M.rx-40-32,1),i.globalAlpha=1,i.fillStyle=o.highlight,i.font="600 17px "+o.font;let w=ia(i,r.data.layers[M.layer].name,n.left-40-42);i.fillText(w,40,x+12);let T=i.measureText(w).width;i.fillStyle=o.plate.caption,i.font="500 13px "+o.mono,i.fillText(String(M.members.length),40+T+10,x+13)}let v=new Map,g=Math.max(2,Math.min(8.2,52/Math.sqrt(t.length)));for(let[S,M]of d){let y=r.base.nodes[S],x=l?.nodes.get(S),w=x?l.color(x):h?o.accent:c?c.get(S)??o.ungrouped:r.groupColors[y.group]??o.ungrouped,T=u.size<8&&u.has(y.id),E=h?a.rank[S]:0,I=T?g*1.38:g*(1-y.mag*.07);v.set(S,{...M,color:w,r:I,root:T,rank:E})}let f=Math.min(1,Math.sqrt(110/Math.max(1,e.subgraph?.result.edgeCount??1)));for(let[S,M]of v)for(let y of r.incident[S]){let x=r.base.edges[y],w=v.get(x.t);if(x.s!==S||!w)continue;let T=l?.edges.get(y);if(h&&!h.has(y)&&!T)continue;let E=x.kind==="cross",I=E&&r.edgeClass[y]==="outer",L=l?.bends.get(y)??0,P=w.y-M.y,U=w.x-M.x,z=Math.hypot(U,P)||1;i.beginPath(),i.moveTo(M.x,M.y);let H=!s&&x.kind==="intra"?Math.min(m[0].ry*.63,z*.32):0;if(i.quadraticCurveTo((M.x+w.x)/2-2*L*P/z,(M.y+w.y)/2+2*L*U/z-H,w.x,w.y),i.setLineDash(I?[4,4]:[]),i.globalAlpha=h?h.has(y)?1:.66:f*(E?.51:.68),i.lineWidth=h?h.has(y)?2.6:1.8:E?1.15:1.45,T)i.strokeStyle=l.color(T);else if(M.color===w.color||f<.4)i.strokeStyle=M.color;else{let N=i.createLinearGradient(M.x,M.y,w.x,w.y);N.addColorStop(0,M.color),N.addColorStop(1,w.color),i.strokeStyle=N}i.stroke()}i.setLineDash([]),i.globalAlpha=1;for(let{i:S,x:M,y,color:x,r:w,root:T}of v.values())i.save(),i.translate(M,y),T&&(i.strokeStyle=x,i.lineWidth=1.25,i.beginPath(),i.arc(0,0,w*1.7,0,2*Math.PI),i.stroke()),Rb(i,r.base.nodes[S].shape,w),!p&&g>4&&(i.shadowBlur=18,i.shadowColor=x),i.strokeStyle=o.background,i.lineWidth=p?3.5:2,i.stroke(),i.fillStyle=x,i.fill(),r.base.nodes[S].shape==="tablet"&&w>4&&(i.shadowBlur=0,i.strokeStyle=x,i.lineWidth=2,i.stroke(),i.fillStyle=o.background,i.globalAlpha=.77,i.fill()),i.restore();let _=[...v.values()].sort((S,M)=>Number(M.root)-Number(S.root)||+!!M.rank-+!!S.rank||r.adj[M.i].length-r.adj[S.i].length),b=_.map(S=>{let M=S.r*(S.root?1.7:1.2)+2;return{left:S.x-M,right:S.x+M,top:S.y-M,bottom:S.y+M}});i.lineJoin="round",i.strokeStyle=o.label.halo,i.lineWidth=4,i.textAlign="center";for(let S of _.slice(0,160)){let M=S.root?18:t.length>55?13:15;i.font=(S.root||S.rank?"700 ":"550 ")+M+"px "+(r.base.nodes[S.i].mono?o.mono:o.font);let y=ia(i,(S.rank?S.rank+" \xB7 ":"")+r.specs[S.i].label,158),x=i.measureText(y).width/2+3,w=M/2+3,T=S.r*(S.root?1.7:1.2)+5;for(let[E,I]of[[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]]){let L=S.x+(x+T)*E,P=S.y+(w+T)*I,U=L-x,z=L+x,H=P-w,N=P+w;if(!(U<n.left||z>n.right||H<n.top-8||N>n.bottom+8)&&!b.some(D=>U<D.right&&z>D.left&&H<D.bottom&&N>D.top)){b.push({left:U,right:z,top:H,bottom:N}),i.fillStyle=S.root?o.highlight:o.label.primary,i.strokeText(y,L,P),i.fillText(y,L,P);break}}}i.restore()}var Op=1e4,na=i=>Number.isFinite(i)&&Math.abs(i)<=Op;function Bp(i){return{mode:i.mode,positions:i.positions.map(([e,t])=>[e,t]),pinned:i.pinned.slice()}}function Vc(i,e,t=new Map,n=[]){if(e.length===n.length)return e.map(c=>t.get(c));if(e.length===1)return[[0,0]];let s=new Set(n),r=new Map(e.map((c,p)=>[i.index.get(c),p])),a=e.map(c=>{let p=t.get(c);return p?s.has(c)?{fx:p[0],fy:p[1]}:{x:p[0],y:p[1]}:{}}),o=[];for(let[c,p]of r)for(let u of i.adj[c]){let d=r.get(u);d!==void 0&&p<d&&o.push({source:p,target:d})}let l=Math.max(3,Math.min(64,Math.floor(6e4/(a.length+o.length+1))));Wr(a).stop().force("link",xl(o).distance(6).strength(.4)).force("charge",vl().strength(-9).distanceMax(24)).force("x",Xr(0).strength(.07)).force("y",qr(0).strength(.1)).force("collision",Hr(2.3)).alphaDecay(1-.01**(1/l)).tick(l);let h=c=>Math.max(-1e4,Math.min(Op,Math.round(c*1e3)/1e3));return a.map((c,p)=>s.has(e[p])?t.get(e[p]):[h(c.x),h(c.y)])}function Pb(i,e,t){if(t.mode!=="layered")return new Map(e.map((n,s)=>[i.index.get(n),t.positions[s]]))}var Bl=6;function qc(i){let e=i.scheme==="light"?ua:fi;return[...new Set([...i.palette.slice(0,Bl),...e.palette])].slice(0,Bl)}function rp(i){if(!Array.isArray(i))return!1;for(let e of i)if(typeof e!="string")return!1;return new Set(i).size===i.length}function kp(i,e){if(!Array.isArray(i)||i.length>Bl)return!1;let t=new Set,n=new Set,s=new Set,r=(a,o)=>typeof a=="string"&&a.length<=o&&a.trim()===a&&!!a&&!/[\x00-\x1f\x7f]/.test(a);for(let a of i){if(!a||!r(a.name,32)||n.has(a.name)||a.note!==void 0&&!r(a.note,80)||!Number.isInteger(a.color)||a.color<0||a.color>=Bl||t.has(a.color)||!Array.isArray(a.nodes)||!a.nodes.length)return!1;n.add(a.name),t.add(a.color);for(let o of a.nodes){if(!e.has(o)||s.has(o))return!1;s.add(o)}}return!0}function kl(i,e){return i.map(({name:t,note:n,color:s,nodes:r})=>({name:t,...n&&{note:n},color:s,nodes:e?r.filter(a=>e.has(a)):r.slice()})).filter(t=>t.nodes.length)}function zp(i){if(!i||typeof i!="object")return!1;let{version:e,nodes:t,roots:n,selected:s,excluded:r,hidden:a,expanded:o,placement:l,groups:h}=i;if(e!==1||![t,n,s,r,a,o].every(rp)||!n.length)return!1;let c=new Set(t);if(h!==void 0&&!kp(h,c))return!1;if(l!==void 0){if(!l||!["free","layered"].includes(l.mode)||!rp(l.pinned)||!l.pinned.every(p=>c.has(p))||!Array.isArray(l.positions)||l.positions.length!==t.length)return!1;for(let p of l.positions)if(!Array.isArray(p)||p.length!==2||!na(p[0])||!na(p[1]))return!1}return n.every(p=>c.has(p))&&s.every(p=>c.has(p))&&r.every(p=>!c.has(p))}function Yc(i,e,t){let n=i.index.get(t);return n!==void 0&&!e.has(i.base.nodes[n].layer)}function Ib(i,e){if(!zp(e))return null;let t=Up(i,e);return t&&[e.nodes,e.excluded].every(n=>n.every(s=>Yc(t.m,t.hidden,s)))?{value:e,model:t.m}:null}function Lb(i){let e=i.subgraph?.result;return!e?.nodes.length||!i.model?null:{version:1,nodes:e.nodes.slice(),roots:e.roots.slice(),selected:e.selected.slice(),excluded:e.excluded.slice(),placement:Bp(e.placement),...e.groups.length&&{groups:kl(e.groups)},hidden:i.hidden.list(i.model.data.layers).sort(),expanded:i.expansion.expanded.sort()}}function $c(i,e,t=!1){let n=i.model,s=i.subgraph,{nodes:r,roots:a,selected:o,excluded:l,picking:h,placement:c,groups:p}=e,u=i.state.scope?.rank,d=u?.length===n.base.nodes.length?u.fill(0):new Int32Array(n.base.nodes.length);for(let b of l)d[n.index.get(b)]=-1;let m=!h&&c.mode==="layered"?{occupied:new Set,presence:Array(n.data.layers.length)}:void 0;for(let b of r){let S=n.index.get(b);d[S]=1,m?.occupied.add(n.base.nodes[S].layer)}s.plates=m;let v=Wt(i),g=new Set;for(let b of o){let S=n.index.get(b);d[S]=2;for(let M of n.adj[S]){let y=n.base.nodes[M];!d[M]&&!v.has(y.layer)&&g.add(y.id)}}let f=s.result.edgeCount;if(r!==s.result.nodes){let b=0;for(let S of r)for(let M of n.adj[n.index.get(S)])d[M]>0&&b++;f=b/2}s.next=[...g];let _=p.length?new Map:void 0;if(_){let b=qc(i.theme);for(let S of p)for(let M of S.nodes)_.set(n.index.get(M),b[S.color])}return i.state.scope={rank:d,path:null,picking:h,colors:_,plane:h?void 0:Pb(n,r,c)},s.result={nodes:r,roots:a,selected:o,excluded:l,picking:h,placement:c,groups:p,edgeCount:f,nextCount:g.size,canUndo:!!s.history.length},t&&Pn(i,i.reducedMotion?0:.4),$e(i,"subgraph",s.result),s.result}var Dl={nodes:[],roots:[],selected:[],excluded:[],picking:!0,edgeCount:0,nextCount:0,canUndo:!1,placement:{mode:"layered",positions:[],pinned:[]},groups:[]};function ap(i,e,t){let n=i.model;if(!n||i.disposed||i.active)return null;let s=i.exploration?.result,r=Wt(i),a=n.base.nodes[i.state.selected],o=e?[...new Set(e)]:a&&!r.has(a.layer)?[a.id]:[];if(o.some(h=>!Yc(n,r,h)))return null;let l=!e&&s?.nodes.length?[...new Set((s.comparison?s.paths.flat():s.nodes).map(h=>h.id))]:o;return _i(i),i.subgraph={result:Dl,history:[],next:[],restore:Ol(i)},$c(i,t?{groups:kl(t.groups??[]),nodes:t.nodes.slice(),roots:t.roots.slice(),selected:t.selected.slice(),excluded:t.excluded.slice(),picking:!1,placement:t.placement?Bp(t.placement):{mode:"layered",positions:Vc(n,t.nodes),pinned:[]}}:{...Dl,nodes:l,roots:o,selected:o,picking:!l.length,placement:{...Dl.placement,positions:Vc(n,l)}},!0)}function Nb(i,e){let t=new Set(e.selected),n=e.nodes.filter(o=>!t.has(o)),s=e.roots.filter(o=>!t.has(o));if(!s.length)return{nodes:n,roots:n,excluded:[...e.excluded,...t]};let r=new Set(n),a=[...s];for(let o of s)r.delete(o);for(let o=0;o<a.length;o++)for(let l of i.adj[i.index.get(a[o])]){let h=i.base.nodes[l].id;r.delete(h)&&a.push(h)}return{roots:s,nodes:n.filter(o=>!r.has(o)),excluded:[...e.excluded,...t,...r]}}function Hc(i,e,t){let n=i.subgraph,s=i.model;if(!n||!s)return null;let{result:r,history:a,next:o}=n,l=r.placement,h=r;if(e==="fit")return Pn(i,i.reducedMotion?0:.4),r;if(e==="undo"){let c=a.pop();if(!c)return r;h=c.state}else if(e==="reset")h=Dl;else if(e==="free"||e==="layered"||e==="relayout"){if(!r.nodes.length||!r.picking&&e===l.mode)return r;h={...r,picking:!1,placement:{...l,mode:e==="layered"?"layered":"free"}}}else if(e==="pick"||e==="isolate"){if(!r.nodes.length||r.picking===(e==="pick"))return r;h={...r,picking:!r.picking}}else if(e==="expand"){if(!o.length)return r;h={...r,nodes:[...r.nodes,...o],selected:o,picking:!1}}else if(e==="hide"){if(!r.selected.length||r.selected.length===r.nodes.length)return r;h={...r,...Nb(s,r),selected:[],picking:!1}}else{if(typeof e!="object")return null;if("groups"in e){if(!kp(e.groups,new Set(r.nodes)))return null;h={...r,groups:kl(e.groups)}}else if("move"in e){let c=r.nodes.indexOf(e.move);if(c<0||r.picking||l.mode!=="free"||!na(e.x)||!na(e.z))return null;let p=l.positions.slice();p[c]=[e.x,e.z];let u=[...new Set([...l.pinned,e.move])];h={...r,placement:{...l,positions:p,pinned:u}}}else if("pin"in e){if(typeof e.pin!="boolean"||e.ids!==void 0&&!Array.isArray(e.ids))return null;let c=new Set(l.pinned),p=new Set(r.nodes);for(let u of e.ids??r.selected){if(!p.has(u))return null;e.pin?c.add(u):c.delete(u)}if(c.size===l.pinned.length)return r;h={...r,placement:{...l,pinned:[...c]}}}else if("select"in e){let c=new Set(r.nodes);if(!Array.isArray(e.select)||e.select.some(p=>!c.has(p)))return null;h={...r,selected:[...new Set(e.select)]}}else{let c=e.toggle;if(!Yc(s,Wt(i),c))return null;let p=new Set(r.selected);p.delete(c)||p.add(c),h={...r,selected:[...p]},r.nodes.includes(c)||(h={...h,nodes:[...r.nodes,c],roots:[...r.roots,c],excluded:r.excluded.filter(u=>u!==c)})}}if(e!=="undo"){if(e==="relayout"||h.nodes!==r.nodes){let c=new Map(r.nodes.map((m,v)=>[m,l.positions[v]])),p=new Set(h.nodes);e==="hide"&&(h={...h,groups:kl(r.groups,p)});let u=l.pinned.filter(m=>p.has(m)),d=e==="hide"?h.nodes.map(m=>c.get(m)):Vc(s,h.nodes,c,u);h={...h,placement:{...h.placement,positions:d,pinned:u}}}a.push({state:r,expanded:t}),a.length>20&&a.shift()}return $c(i,h,h.picking!==r.picking||!h.picking&&(h.nodes!==r.nodes||e==="relayout"||h.placement.mode!==l.mode))}var Db=900,ks=1280,Jn=720,Ll=2;function Gp(i,e,t,n){let{theme:s}=e;i.save(),i.lineWidth=2,i.lineJoin=i.lineCap="round",i.strokeStyle=s.accent;for(let r of[0,5,10])i.beginPath(),i.moveTo(t,n-5+r),i.lineTo(t+12,n+r),i.lineTo(t+24,n-5+r),r||(i.lineTo(t+12,n-10),i.closePath()),i.stroke();i.font="700 19px "+s.mono,i.textBaseline="middle",i.fillStyle=s.highlight,i.fillText("kgstrata",t+36,n),i.restore()}function Fb(i,e,t,n){let{theme:s,model:r}=e;Gp(i,e,40,42),i.save(),i.fillStyle=s.line,i.globalAlpha=.29,i.fillRect(40,79,1200,1),i.fillRect(195,30,1,24),i.globalAlpha=1;let a=t.roots.slice(0,3).map(h=>r.specs[r.index.get(h)].label),o=n.title?.trim().replace(/[\r\n\t]+/g," ")||a.join(" \xB7 ")+(t.roots.length>3?"  +"+(t.roots.length-3):"");i.textBaseline="middle";let l=1019;if(n.showStats!==!1){let h=new Set(t.nodes.map(p=>r.base.nodes[r.index.get(p)].layer)),c=di(e.locale,"ui.print-counts",{layers:h.size,nodes:t.nodes.length,edges:t.edgeCount},e.messages);i.textAlign="right",i.font="500 15px "+s.font,i.fillStyle=s.label.secondary,i.fillText(c,1240,42,420),l-=Math.min(i.measureText(c).width,420)+36}i.textAlign="left",i.font="600 22px "+s.font,i.fillStyle=s.highlight,i.fillText(ia(i,o,l),221,42),i.restore()}function Ub(i,e,t){let{theme:n}=e,s=qc(n),r=Math.min(t.length,3),a=1200/r,o=Jn-Math.ceil(t.length/r)*86-12;i.save(),i.fillStyle=n.line,i.globalAlpha=.29,i.fillRect(40,o,1200,1),i.globalAlpha=1;for(let[l,h]of t.entries()){let c=40+l%r*a,p=o+Math.floor(l/r)*86+32;i.fillStyle=s[h.color],i.beginPath(),i.arc(c+7,p-6,6.5,0,Math.PI*2),i.fill(),i.fillStyle=n.highlight,i.font="600 16px "+n.font;let u=ia(i,h.name,a-104);i.fillText(u,c+26,p);let d=i.measureText(u).width;if(i.fillStyle=n.plate.caption,i.font="500 14px "+n.mono,i.fillText(String(h.nodes.length),c+38+d,p,52),!h.note)continue;i.font="500 14px "+n.font,i.fillStyle=n.label.secondary;let m=Mp(h.note),v=m.length;for(;v&&i.measureText(m.slice(0,v).join("")).width>a-50;)v--;i.fillText(m.slice(0,v).join(""),c+26,p+24),v<m.length&&i.fillText(ia(i,m.slice(v).join(""),a-50),c+26,p+45)}return i.restore(),o}function Ob(i,e,t,n){let{theme:s}=e,{nodes:r,filter:a,comparison:o,pathIndex:l}=t,h=(f,_)=>di(e.locale,f,_,e.messages),c=(f,_,b,S,M=s.highlight,y=500)=>{i.font=y+" "+S+"px "+s.font,i.fillStyle=M;let x=ks-_-28;if(i.measureText(f).width>x){let w=Array.from(f).slice(0,100);for(;w.length&&i.measureText(w.join("")+"\u2026").width>x;)w.pop();f=w.join("")+"\u2026"}i.fillText(f,_,b)},p=(f,_)=>{i.fillStyle=f,i.fillRect(928,_-7,24,4)};i.fillStyle=s.background,i.fillRect(Db,0,380,Jn),Gp(i,e,928,33),c(r[0].label+" \u2192 "+r[r.length-1].label,928,81,22,s.highlight,600);let u=h(a.direction==="outgoing"?"ui.explore-out":a.direction==="incoming"?"ui.explore-in":"ui.explore-both"),d=a.types?.map(f=>f===null?h("ui.explore-untyped"):n.get(f)||f);a.containment&&d?.push(h("ui.explore-contain")),c(u+" \xB7 "+(d?.join(" / ")??h("ui.explore-types")),928,111,14,s.label.primary);let m=150;for(let[f,_]of t.paths.entries())(o||f===l)&&(p(o?.colors[f]??s.accent,m),c(h(_.length===2?"ui.explore-single":"ui.explore-option",{i:f+1,n:_.length-1}),964,m,15,f===l?s.highlight:s.label.primary,f===l?700:400),m+=25);o&&(p(o.sharedColor,m),c(h("ui.explore-shared",{nodes:o.sharedNodes,edges:o.sharedEdges}),964,m,14,s.label.primary),m+=25),i.fillStyle=s.line,i.fillRect(928,m,324,1);let v=o?.colors[l]??s.accent,g=Math.min(65,(Jn-m-80)/Math.max(1,Math.min(11,r.length-1)));m+=44;for(let f=0;f<r.length;f++){if(r.length>12&&f===6)c("\u2026",928,m,18),f=r.length-6;else{let{label:_,via:b}=r[f];b&&c((b.reversed?"\u2191  ":"\u2193  ")+(b.label||h(b.kind==="contain"?"ui.explore-contain":"ui.explore-untyped")),963,m-g/2,12,s.label.primary),c(String(f+1),928,m,15,v,600),c(_,963,m,16,s.highlight,600)}m+=g}}async function op(i,e,t={}){let n=i.exploration?.result,s=i.subgraph?.result,r=s?.nodes??(n?.comparison?[...new Set(n.paths.flat().map(c=>c.id))]:n?.nodes.map(c=>c.id));if(!i.model||!r?.length||i.disposed||i.active||!i.state.scope)return null;let a=document.createElement("canvas");a.width=ks*Ll,a.height=Jn*Ll;let o=a.getContext("2d");if(!o)return null;o.scale(Ll,Ll);let{backdrop:l}=i.theme,h=o.createRadialGradient(ks/2,Jn/2,0,ks/2,Jn/2,ks*.73);if(h.addColorStop(0,l.center),h.addColorStop(.72,l.mid),h.addColorStop(1,l.edge),o.fillStyle=h,o.fillRect(0,0,ks,Jn),s){Fb(o,i,s,t);let c=s.groups.length&&t.showLegend!==!1?Ub(o,i,s.groups):708,p=t.layout==="free"?s.placement.positions:void 0;sp(o,i,r,{left:p?32:182,right:1240,top:92,bottom:c-12},p)}else n&&e&&(sp(o,i,r,{left:165,right:876,top:32,bottom:688}),Ob(o,i,n,e));return new Promise(c=>a.toBlob(c,"image/png"))}var Bb=class{el;pick;looks;actions;x=-1;y=-1;down=null;active=new Set;lastTouch=!1;drag;moved=!1;constructor(i,e,t,n){this.el=i,this.pick=e,this.looks=t,this.actions=n,i.addEventListener("pointermove",this.onMove),i.addEventListener("pointerdown",this.onDown),i.addEventListener("pointerup",this.onUp),i.addEventListener("pointercancel",this.onCancel),i.addEventListener("pointerleave",this.onLeave),i.addEventListener("dblclick",this.onDouble)}detach(){this.drag?.end(),this.el.removeEventListener("pointermove",this.onMove),this.el.removeEventListener("pointerdown",this.onDown),this.el.removeEventListener("pointerup",this.onUp),this.el.removeEventListener("pointercancel",this.onCancel),this.el.removeEventListener("pointerleave",this.onLeave),this.el.removeEventListener("dblclick",this.onDouble)}at(i){let e=this.el.getBoundingClientRect();return{x:i.clientX-e.left,y:i.clientY-e.top}}onMove=i=>{let e=this.at(i);if(this.x=e.x,this.y=e.y,this.down?.id===i.pointerId){if(this.drag){i.stopImmediatePropagation?.(),(this.moved||this.dragged(e))&&(this.moved=!0,this.drag.move(e));return}this.dragged(e)&&(this.down=null)}let t=this.looks();t&&!i.buttons&&i.pointerType!=="touch"&&this.actions.hover(this.pick(this.x,this.y,t,!1))};dragged(i){let e=this.down;return e&&Math.hypot(i.x-e.x,i.y-e.y)>(e.touch?8:4)}onDown=i=>{this.active.add(i.pointerId);let e=this.at(i);this.lastTouch=i.pointerType==="touch",this.down=this.active.size===1&&i.isPrimary!==!1&&(i.button??0)===0?{...e,id:i.pointerId,touch:this.lastTouch}:null,this.drag?.end(),this.moved=!1;let t=this.down&&this.looks();this.drag=t?this.actions.drag?.(e,this.lastTouch,t):void 0,this.x=e.x,this.y=e.y};onUp=i=>{this.active.delete(i.pointerId);let e=this.down;if(!e||e.id!==i.pointerId)return;let t=this.at(i),n=this.moved||this.dragged(t);this.down=null,this.x=t.x,this.y=t.y,this.drag?.end(n?t:void 0),this.drag=void 0;let s=this.looks();!n&&s&&this.actions.click(this.pick(this.x,this.y,s,e.touch),e.touch)};onCancel=i=>{this.active.delete(i.pointerId),this.down?.id===i.pointerId&&(this.drag?.end(),this.drag=void 0,this.down=null)};onLeave=i=>{this.onCancel(i),this.actions.hover(-1)};onDouble=i=>{let e=this.looks();if(!e)return;let t=this.at(i),n=this.pick(t.x,t.y,e,this.lastTouch);n>=0&&this.actions.double(n)}};function kb(i,e,t,n,s){jn(i);let{looks:r,active:a,model:o}=i,{x:l,y:h}=n,c=e>=0&&r&&i.events.has("overlap")?i.renderer.overlaps(l,h,r,t,e):[];if(!r||c.length<2)return s(e,n);zl(i,-1,n);let p=c.map(({index:d,x:m,y:v,radius:g})=>({...Rn(i,d,!!a),x:m,y:v,radius:g,color:r.nodes[d].color})),u={pointer:{x:l,y:h},candidates:p,preview(d,m=3){i.overlap!==u||!Number.isFinite(m)||m<=0||(i.renderer.preview={target:d,x:l,y:h,zoom:m},i.invalidate())},choose(d){if(i.overlap!==u||(jn(i),d===null||i.disposed||i.model!==o||i.active!==a))return;let m=p.findIndex(f=>f.id===d);if(m<0)return;let v=c[m].index,g=i.looks?.nodes[v];g?.visible&&g.alpha>=.12&&s(v,{x:l,y:h})}};i.overlap=u,$e(i,"overlap",u)}function zb(i,e){if(e===void 0)return null;let t=i.options.nodeStyles,n=t&&Object.hasOwn(t,e)?t[e]:Object.hasOwn(yl,e)?yl[e]:void 0;return la(n?.childNoun,i.locale)}function Rn(i,e,t){let n=t?i.active:null,s=n?n.mode.model:i.model,r=(n?n.mode.base:s.base).nodes[e],a=n?i.looks?.nodes[e]:void 0,o=s.index.get(r.id)??-1,l=s.specs[o],h=s.data.layers[r.layer],c=r.group>=0?s.data.groups[r.group]:void 0;return{id:r.id,label:a?.label?.text??l?.label??r.id,type:l?.type??null,layer:h?.id??"",layerName:h?.name??"",group:c?.id??null,groupName:c?.name??null,folds:l?.folds?.length??0,childNoun:zb(i,l?.type),expanded:i.expansion.ids.has(r.id)&&!!s.incident[o]?.some(p=>{let u=s.base.edges[p];return u.kind==="contain"&&u.s===o})}}function zl(i,e,t){let n=i.active,s=n?i.modeHover:i.state.hover;n?(i.modeHover=e,n.mode.hover?.(e)):i.state.hover=e,i.renderer.gl.domElement.style.cursor=e>=0?"pointer":"",s===e&&e<0||$e(i,"hover",e>=0?{...Rn(i,e,!!n),pointer:{x:t.x,y:t.y}}:null)}function Gb(i,e){let t=i.model;if(!t||i.active||i.disposed||e===null)return null;let n=t.index.get(e);if(n===void 0)return null;let s=o=>t.groupColors[t.base.nodes[o].group]??t.theme.ungrouped,r=t.incident[n].map(o=>{let{s:l,t:h,kind:c}=t.base.edges[o],p=h===n,u=p?l:h,d=t.base.nodes[u],m=t.data.layers[d.layer];return{kind:c,incoming:p,relation:t.edgeSpec[o],node:{id:d.id,label:t.specs[u].label,layer:m.id,layerName:m.name,color:s(u),hidden:i.hidden.has(m.id)}}}),a=Rn(i,n,!1);return{...a,color:s(n),hidden:i.hidden.has(a.layer),attrs:t.specs[n].attrs,limited:t.specs[n].more??0,relations:r}}function Vb(i){let e=Math.max(0,...i.layers.map(t=>t.nodes.length));return 26*Math.max(1,Math.sqrt(e/110))}var Hb=class{ids;dataRevision=0;normal=null;collapsed=null;baseLayout=null;childLimit;constructor(i=[],e=40){this.ids=new Set(i),this.childLimit=e}load(i,e,t){this.dataRevision++,this.normal=i,this.collapsed=e,this.baseLayout=t}renormalize(i){this.normal=i,this.collapsed=$r(i)}get expanded(){let i=new Set;for(let e of this.normal?.nodes??[])e.parent!==void 0&&i.add(e.parent);return[...this.ids].filter(e=>i.has(e))}set(i){let e=new Set(i);return e.size===this.ids.size&&[...e].every(t=>this.ids.has(t))?!1:(this.ids=e,!0)}toggled(i,e){let t=new Set(this.ids);return e?t.add(i):t.delete(i),t}graph(i=this.expanded){if(!this.normal||!this.collapsed||!this.baseLayout)return null;if(i.length===0)return{data:this.collapsed,layout:this.baseLayout};let e=$r(this.normal,i,{childLimit:this.childLimit});return{data:e,layout:da(this.baseLayout,e)}}};function zs(i,e){if(!e){let t=i.expansion.graph();if(!t)return;e=mc(t.data,t.layout,i.theme,i.colorBy)}i.model=e,i.styler=new Rc(i.model,i.labels),i.stale=!1}var Gs=i=>({nodeStyles:i.options.nodeStyles,palette:i.theme.palette,locale:i.locale});function Wb(i,e,t){return Vp(i,e,t)??$n(e,ta(i,e))}var ta=(i,e)=>({radius:Vb(e),anchor:i.options.anchor});function Vp(i,e,t){let n=i.options.layout?.(e,ta(i,e));if(!n)return null;let s=Tc(e,n,i.locale,i.messages,i.options.anchor);return s?(t?.push(s),null):n}var Hp=i=>i.layers.reduce((e,t)=>e+t.nodes.length,0);function Xb(i,e){let t=i.options.layoutWorker,n=t===!0?300:typeof t=="number"&&!Number.isNaN(t)?t:1/0;return Hp(e)>=n}var Wp=Object.freeze({hero:-1,mix:null,home:-1});function sa(i,e){return Array.from({length:i},(t,n)=>+(n===e))}var lp=(i,e)=>i.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t);function qb(i,e,t){if(i<2)return Wp;let n=e>=0?e:t;return{hero:n,home:n,mix:sa(i,n)}}function Gl(i,e){if(!i.mix||i.hero<0)return i;let t=i.mix.map((a,o)=>e.has(o)?0:a),n=t.map((a,o)=>o).filter(a=>!e.has(a));if(n.length===0)return{...i,mix:t};let s=e.has(i.home)?lp(n,i.home):i.home;if(!e.has(i.hero)&&t.some(a=>a>0))return{hero:i.hero,mix:t,home:s};let r=e.has(i.hero)?lp(n,i.hero):i.hero;return{hero:r,home:s,mix:sa(t.length,r)}}function Xp(i,e,t,n){if(!i.mix||i.hero<0)return i;let s=e.map((a,o)=>{if(n.has(o))return 0;let l=Object.hasOwn(t,a)?t[a]:void 0;return typeof l=="number"&&Number.isFinite(l)?Math.min(1,Math.max(0,l)):0}),r=i.hero;for(let a=0;a<s.length;a++)s[a]>(s[r]??-1)+1e-6&&(r=a);return s.some(a=>a>0)?{...i,hero:r,mix:s}:{...i,hero:r,mix:sa(s.length,r)}}function Yb(i,e){if(i.hero<0||e<0)return{state:i,changed:!1};let t=sa(i.mix?.length??0,e),n=e!==i.hero||!i.mix||t.some((s,r)=>s!==i.mix[r]);return{state:{...i,hero:e,mix:t},changed:n}}function $b(i,e,t){return i.hero<0||e===i.hero&&(i.mix?.[e]??1)>=1?!1:!t.has(e)}function Zb(i,e,t,n,s){if(!i.mix)return i;let r=new Map(e.map((o,l)=>[o,i.mix[l]??0])),a=t.map(o=>r.get(o)??0);return Gl(a.some(o=>o>0)?{...i,mix:a,hero:a.indexOf(Math.max(...a))}:{...i,hero:Math.max(0,n),mix:sa(t.length,Math.max(0,n))},s)}function qp(i,e,t){let n=Object.create(null);return i.mix&&e.forEach((s,r)=>n[s]=i.mix[r]??0),{id:i.hero>=0?e[i.hero]??null:null,follow:t,mix:n}}var Zc=i=>qp(i.hero,rn(i).map(e=>e.id),i.follow);function Vl(i,e,t){if(i.hero.hero<0||e<0)return;let n=Yb(i.hero,e),s=n.changed||i.overlay;i.hero=n.state,i.overlay=!1,i.framing==="top"&&(i.framing="manual"),Ut(i),t==="overview"?i.state.scope?Pn(i,i.reducedMotion?0:.45):i.disposed||an(i,"overview",1.3):typeof t=="function"&&s&&t(),s&&$e(i,"hero",Zc(i))}function hp(i,e,t){i.follow&&$b(i.hero,e,Wt(i))&&Vl(i,e,t==="overview"&&!Hl(i.framing)?"none":t)}function cp(i,e){if(i.hero.hero<0)return;let t=Wc(i,e);t<0||i.hidden.has(e)||(i.hero={...i.hero,home:t},Vl(i,t,"overview"))}function Jb(i,e){i.hero.hero<0||!i.hero.mix||(i.hero=Xp(i.hero,rn(i).map(t=>t.id),e,Wt(i)),i.overlay=!1,Ut(i),Hl(i.framing)?an(i,"overview",.35):i.state.scope&&i.framing==="plugin"&&Pn(i,i.reducedMotion?0:.35),$e(i,"hero",Zc(i)))}var Fc=(i,e)=>(i.add(e),()=>{i.delete(e)}),Kb=class{c;actions;plugins=new Map;overlays=[];frameHooks=new Map;changeHooks=new Set;expandHooks=new Set;disposeHooks=new Set;frameInfo={time:0,dt:0};views;constructor(i,e){this.c=i,this.actions=e,this.views=new du(()=>i.locale)}use(i){if(this.c.disposed&&this.plugins.has(i.name))return this.plugins.get(i.name);if(this.plugins.has(i.name))throw new Qn("plugin-installed",this.actions.text("error.plugin-installed",{name:i.name}));let e=i.install(this.contextFor(i.name));return this.plugins.set(i.name,e),e}notify(i){for(let e of this.changeHooks)e(i)}claimExpand(){return[...this.expandHooks].some(i=>i()===!0)}dropMode(){let i=this.c.active;this.c.active=null,i?.mode.released?.(),this.notify("data")}takeOver(i,e){let t=this.c;if(t.disposed)return{active:!1,release:()=>{}};_i(t);let n=t.active,s={mode:e,owner:i};t.active=s,n&&n.owner!==i&&n.mode.released?.(),t.modeHover=-1,t.renderer.setBase(e.base);let r=t.state.focusLayer!==null;if(t.state.focusLayer=null,t.state.hover=-1,r&&$e(t,"focus",null),$e(t,"hover",null),t.overlay=!1,t.framing==="top"&&(t.framing="manual"),t.hero.mix&&t.model){let a=o=>o.data.layers.map(l=>l.id);t.hero=Zb(t.hero,a(t.model),a(e.model),e.model.layout.anchor,Wt(t))}return t.hidden.resetPresence(e.model.data.layers),this.notify("mode"),Ut(t),$e(t,"layers",kc(t)),{get active(){return t.active===s},release:a=>{t.active===s&&(t.state.hover=-1,$e(t,"hover",null),t.active=null,this.restore(!!a?.rebuild))}}}restore(i){let e=this.c;!e.disposed&&e.model&&((i||e.stale)&&(zs(e),e.state.selected=-1),e.active||(e.renderer.setBase(e.model.renderer),e.hidden.resetPresence(e.model.data.layers),e.hero=Gl(e.hero,Wt(e)),Ut(e),np(e),$e(e,"layers",kc(e))))}needsFrame(){for(let e of this.frameHooks.values())if(e())return!0;let i=this.c;return i.active?i.active.mode.needsFrame?.()??!0:!!i.model&&this.overlays.some(e=>e.needsFrame?.()??!0)}frame(i){let e=this.c,t=this.frameInfo;t.time=e.time,t.dt=i;for(let s of this.frameHooks.keys())s(t);if(e.disposed)return null;let n=e.active;return kf(()=>n?n.mode.looks(t):e.styler?(e.state.time=e.time,e.state.spot=Bf(this.overlays),e.styler.resolve(e.state)):null,this.overlays,t,s=>{let r=Kn(e);if(!r)return;let a=(e.active?.mode.base??r.base).nodes,o=e.hidden.fade(s,r.data.layers,h=>a[h].layer,a.length,i),l=e.subgraph?.plates;if(l&&!n&&!e.state.spot){for(let h=0;h<l.presence.length;h++)l.presence[h]=l.occupied.has(h)?e.hidden.presence[h]:0;s.presence=l.presence}(o!==(e.state.bridgeIn??0)||e.hidden.presence.some(h=>h>0&&h<1))&&e.invalidate(),e.state.bridgeIn=o},!n)}dispose(){let i=this.c.active;this.c.active=null,i?.mode.released?.();for(let e of this.disposeHooks)e()}contextFor(i){let e=this.c,t=this.actions;return{get data(){return t.data()},get model(){return e.model},get current(){return Kn(e)},get mode(){return e.active?.owner??null},renderer:e.renderer,get time(){return e.time},reducedMotion:e.reducedMotion,get locale(){return e.locale},get theme(){return e.theme},text:(n,s)=>t.text(n,s),get disposed(){return e.disposed},get hidden(){return Wt(e)},get expanded(){return e.expansion.ids},get childLimit(){return e.expansion.childLimit},indexOf:n=>ea(e,n),normalize:n=>Ds(n,Gs(e)).data,layoutOf:n=>Wb(e,n),takeOver:n=>this.takeOver(i,n),rebuild:()=>this.restore(!0),overlay:n=>(this.overlays.push(n),e.invalidate(),()=>{let s=this.overlays.indexOf(n);s>=0&&(this.overlays.splice(s,1),e.invalidate())}),invalidate:e.invalidate,onFrame:(n,s=()=>!0)=>(this.frameHooks.set(n,s),e.invalidate(),()=>{this.frameHooks.delete(n)}),onChange:n=>Fc(this.changeHooks,n),onExpand:n=>Fc(this.expandHooks,n),onDispose:n=>Fc(this.disposeHooks,n),registerView:(n,s)=>this.views.register(n,s),on:(n,s,r)=>Ip(e,n,s,r),followTo:(n,s="none")=>{let r=Wc(e,n);r>=0&&t.followTo(r,s)},releaseFocus:()=>{e.state.focusLayer!==null&&(e.state.focusLayer=null,Ut(e),$e(e,"focus",null))},select:n=>t.select(n),fit:(n,s)=>{let r=Kn(e);r&&zc(e,Np(r,n,a=>ea(e,a,r)),s)},fitPoints:(n,s)=>zc(e,n,s),releaseCamera:n=>np(e,n?.duration)}}},jb=class{c;host;pendingWarmup=null;raf=null;timer;last=0;aspect=0;fitHeight=1;lost=!1;visible=!0;observer=null;size;pixel;constructor(i,e,t){this.c=i,this.host=e;let n=i.renderer.gl.domElement;n.addEventListener("webglcontextlost",this.onLost),n.addEventListener("webglcontextrestored",this.onRestored),typeof IntersectionObserver=="function"&&(this.observer=new IntersectionObserver(this.onIntersect),this.observer.observe(n)),typeof ResizeObserver=="function"&&(this.size=new ResizeObserver(this.request),this.size.observe(t)),globalThis.addEventListener?.("resize",this.request),i.renderer.rig.controls.addEventListener("change",this.request),this.watchPixel()}get paused(){return this.c.disposed||this.lost||!this.visible}watchPixel=()=>{this.pixel=globalThis.matchMedia?.(`(resolution: ${globalThis.devicePixelRatio}dppx)`),this.pixel?.addEventListener?.("change",this.watchPixel,{once:!0}),this.request()};request=()=>{this.paused||this.raf!==null||(this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.raf=requestAnimationFrame(this.tick))};cancel(){this.raf!==null&&cancelAnimationFrame(this.raf),clearTimeout(this.timer),this.raf=null,this.last=0}tick=i=>{let e=this.c;if(this.raf=null,this.paused||document.hidden)return;

let t=this.last?Math.min(.05,(i-this.last)/1e3):.016;if(this.last=i,e.renderer.resize(),this.pendingWarmup){let{nodes:o,edges:l}=this.pendingWarmup;this.pendingWarmup=null,e.renderer.warmup(o,l)}let{fitAspect:n,fitHeight:s}=e.renderer.rig;(Math.abs(n-this.aspect)>.001||Math.abs(s-this.fitHeight)>.001)&&(this.aspect=n,this.fitHeight=s,Hl(e.framing)&&(e.model||e.active)?an(e,e.framing,0):e.framing==="plugin"&&e.state.scope&&Pn(e,0)),e.time+=t;let r=this.host.frame(t);if(r){e.looks=r;let o=e.renderer.frame(r,t,e.time);$e(e,"tick",e.time),e.passive.emit("tick",e.time),(o||e.events.has("tick"))&&this.request()}if(this.paused||(this.host.needsFrame()&&this.request(),this.raf!==null))return;let a=e.renderer.rig;if(r&&!r.flat&&a.idleRotate){let o=a.rotateDelay;if(!o)return this.request();this.timer=setTimeout(this.request,o)}this.last=0};onIntersect=i=>{let e=i[i.length-1];e&&e.isIntersecting!==this.visible&&(this.visible=e.isIntersecting,this.visible?this.request():this.cancel())};onLost=i=>{i.preventDefault(),this.c.disposed||this.lost||(this.lost=!0,this.cancel(),$e(this.c,"contextlost",null))};onRestored=()=>{!this.c.disposed&&this.lost&&(this.lost=!1,this.c.renderer.restore(),$e(this.c,"contextrestored",null))};stop(){this.pendingWarmup=null,this.cancel(),this.observer?.disconnect(),this.size?.disconnect(),globalThis.removeEventListener?.("resize",this.request),this.pixel?.removeEventListener?.("change",this.watchPixel),this.c.renderer.rig.controls.removeEventListener?.("change",this.request);let i=this.c.renderer.gl.domElement;i.removeEventListener("webglcontextlost",this.onLost),i.removeEventListener("webglcontextrestored",this.onRestored)}},Fl=AM(wM(((i,e,t)=>{((n,s)=>{typeof define=="function"&&define.amd?define([],s):typeof e=="object"&&e.exports?e.exports=s():n.fuzzysort=s()})(t,n=>{var s=(W,V)=>{if(!W||!V)return j;var Q=g(W);D(V)||(V=v(V));var K=Q.bitflags;return(K&V._bitflags)===K?_(Q,V):j},r=(W,V,Q)=>{if(!W)return Q?.all?f(V,Q):re;var K=g(W),le=K.bitflags,ge=K.containsSpace,se=d(Q?.threshold||0),Me=Q?.limit||F,ye=0,Ae=0,ke=V.length;function it(Oe){ye<Me?(X.add(Oe),++ye):(++Ae,Oe._score>X.peek()._score&&X.replaceTop(Oe))}if(Q?.key)for(var ht=Q.key,Le=0;Le<ke;++Le){var vt=V[Le],We=N(vt,ht);if(We&&(D(We)||(We=v(We)),(le&We._bitflags)===le)){var Ze=_(K,We);Ze!==j&&(Ze._score<se||(Ze.obj=vt,it(Ze)))}}else if(Q?.keys){var yt=Q.keys,dt=yt.length;e:for(var Le=0;Le<ke;++Le){for(var vt=V[Le],k=0,st=0;st<dt;++st){var ht=yt[st],We=N(vt,ht);We?(D(We)||(We=v(We)),z[st]=We,k|=We._bitflags):z[st]=ae}if((le&k)===le){if(ge)for(let R=0;R<K.spaceSearches.length;R++)P[R]=B;for(var st=0;st<dt;++st)if(We=z[st],We===ae)H[st]=ae;else if(H[st]=_(K,We,!1,ge),H[st]===j)H[st]=ae;else if(ge)for(let A=0;A<K.spaceSearches.length;A++){if(U[A]>-1e3&&P[A]>B){var Be=(P[A]+U[A])/4;Be>P[A]&&(P[A]=Be)}U[A]>P[A]&&(P[A]=U[A])}if(ge){for(let R=0;R<K.spaceSearches.length;R++)if(P[R]===B)continue e}else{var ze=!1;for(let R=0;R<dt;R++)if(H[R]._score!==B){ze=!0;break}if(!ze)continue}var ue=new c(dt);for(let R=0;R<dt;R++)ue[R]=H[R];if(ge){var je=0;for(let R=0;R<K.spaceSearches.length;R++)je+=P[R]}else{var je=B;for(let A=0;A<dt;A++){var Ze=ue[A];if(Ze._score>-1e3&&je>B){var Be=(je+Ze._score)/4;Be>je&&(je=Be)}Ze._score>je&&(je=Ze._score)}}if(ue.obj=vt,ue._score=je,Q?.scoreFn){if(je=Q.scoreFn(ue),!je)continue;je=d(je),ue._score=je}je<se||it(ue)}}}else for(var Le=0;Le<ke;++Le){var We=V[Le];if(We&&(D(We)||(We=v(We)),(le&We._bitflags)===le)){var Ze=_(K,We);Ze!==j&&(Ze._score<se||it(Ze))}}if(ye===0)return re;for(var Fe=Array(ye),Le=ye-1;Le>=0;--Le)Fe[Le]=X.poll();return Fe.total=ye+Ae,Fe},a=(W,V="<b>",Q="</b>")=>{for(var K=typeof V=="function"?V:void 0,le=W.target,ge=le.length,se=W.indexes,Me="",ye=0,Ae=0,ke=!1,it=[],ht=0;ht<ge;++ht){var Le=le[ht];if(se[Ae]===ht){if(++Ae,ke||(ke=!0,K?(it.push(Me),Me=""):Me+=V),Ae===se.length){K?(Me+=Le,it.push(K(Me,ye++)),Me="",it.push(le.substr(ht+1))):Me+=Le+Q+le.substr(ht+1);break}}else ke&&(ke=!1,K?(it.push(K(Me,ye++)),Me=""):Me+=Q);Me+=Le}return K?it:Me},o=W=>{typeof W=="number"?W=""+W:typeof W!="string"&&(W="");var V=M(W);return p(W,{_targetLower:V._lower,_targetLowerCodes:V.lowerCodes,_bitflags:V.bitflags})},l=()=>{w.clear(),T.clear()};class h{get indexes(){return this._indexes.slice(0,this._indexes.len).sort((V,Q)=>V-Q)}set indexes(V){return this._indexes=V}highlight(V,Q){return a(this,V,Q)}get score(){return u(this._score)}set score(V){this._score=d(V)}}class c extends Array{get score(){return u(this._score)}set score(V){this._score=d(V)}}var p=(W,V)=>{let Q=new h;return Q.target=W,Q.obj=V.obj??j,Q._score=V._score??B,Q._indexes=V._indexes??[],Q._targetLower=V._targetLower??"",Q._targetLowerCodes=V._targetLowerCodes??j,Q._nextBeginningIndexes=V._nextBeginningIndexes??j,Q._bitflags=V._bitflags??0,Q},u=W=>W===B?0:W>1?W:Math.E**(((-W+1)**.04307-1)*-2),d=W=>W===0?B:W>1?W:1-(Math.log(W)/-2+1)**(1/.04307),m=W=>{typeof W=="number"?W=""+W:typeof W!="string"&&(W=""),W=W.trim();var V=M(W),Q=[];if(V.containsSpace){var K=W.split(/\s+/);K=[...new Set(K)];for(var le=0;le<K.length;le++)if(K[le]!==""){var ge=M(K[le]);Q.push({lowerCodes:ge.lowerCodes,_lower:K[le].toLowerCase(),containsSpace:!1})}}return{lowerCodes:V.lowerCodes,_lower:V._lower,containsSpace:V.containsSpace,bitflags:V.bitflags,spaceSearches:Q}},v=W=>{if(W.length>999)return o(W);var V=w.get(W);return V===void 0&&(V=o(W),w.set(W,V)),V},g=W=>{if(W.length>999)return m(W);var V=T.get(W);return V===void 0&&(V=m(W),T.set(W,V)),V},f=(W,V)=>{var Q=[];Q.total=W.length;var K=V?.limit||F;if(V?.key)for(var le=0;le<W.length;le++){var ge=W[le],se=N(ge,V.key);if(se!=j){D(se)||(se=v(se));var Me=p(se.target,{_score:se._score,obj:ge});if(Q.push(Me),Q.length>=K)return Q}}else if(V?.keys)for(var le=0;le<W.length;le++){for(var ge=W[le],ye=new c(V.keys.length),Ae=V.keys.length-1;Ae>=0;--Ae){var se=N(ge,V.keys[Ae]);se?(D(se)||(se=v(se)),se._score=B,se._indexes.len=0,ye[Ae]=se):ye[Ae]=ae}if(ye.obj=ge,ye._score=B,Q.push(ye),Q.length>=K)return Q}else for(var le=0;le<W.length;le++){var se=W[le];if(se!=j&&(D(se)||(se=v(se)),se._score=B,se._indexes.len=0,Q.push(se),Q.length>=K))return Q}return Q},_=(W,V,Q=!1,K=!1)=>{if(Q===!1&&W.containsSpace)return b(W,V,K);for(var le=W._lower,ge=W.lowerCodes,se=ge[0],Me=V._targetLowerCodes,ye=ge.length,Ae=Me.length,Le=0,ke=0,it=0;;){var ht=se===Me[ke];if(ht){if(E[it++]=ke,++Le,Le===ye)break;se=ge[Le]}if(++ke,ke>=Ae)return j}var Le=0,vt=!1,We=0,Ze=V._nextBeginningIndexes;Ze===j&&(Ze=V._nextBeginningIndexes=x(V.target)),ke=E[0]===0?0:Ze[E[0]-1];var yt=0;if(ke!==Ae)for(;;)if(ke>=Ae){if(Le<=0||(++yt,yt>200))break;--Le;var dt=I[--We];ke=Ze[dt]}else{var ht=ge[Le]===Me[ke];if(ht){if(I[We++]=ke,++Le,Le===ye){vt=!0;break}++ke}else ke=Ze[ke]}var k=ye<=1?-1:V._targetLower.indexOf(le,E[0]),st=!!~k,Be=st?k===0||V._nextBeginningIndexes[k-1]===k:!1;if(st&&!Be){for(var ze=0;ze<Ze.length;ze=Ze[ze])if(!(ze<=k)){for(var ue=0;ue<ye&&ge[ue]===V._targetLowerCodes[ze+ue];ue++);if(ue===ye){k=ze,Be=!0;break}}}var je=A=>{for(var q=0,oe=0,te=1;te<ye;++te)A[te]-A[te-1]!==1&&(q-=A[te],++oe);var fe=A[ye-1]-A[0]-(ye-1);if(q-=(12+fe)*oe,A[0]!==0&&(q-=A[0]*A[0]*.2),!vt)q*=1e3;else{for(var pe=1,te=Ze[0];te<Ae;te=Ze[te])++pe;pe>24&&(q*=(pe-24)*10)}return q-=(Ae-ye)/2,st&&(q/=1+ye*ye*1),Be&&(q/=1+ye*ye*1),q-=(Ae-ye)/2,q};if(vt)if(Be){for(var ze=0;ze<ye;++ze)E[ze]=k+ze;var Fe=E,Oe=je(E)}else var Fe=I,Oe=je(I);else{if(st)for(var ze=0;ze<ye;++ze)E[ze]=k+ze;var Fe=E,Oe=je(Fe)}V._score=Oe;for(var ze=0;ze<ye;++ze)V._indexes[ze]=Fe[ze];V._indexes.len=ye;let R=new h;return R.target=V.target,R._score=V._score,R._indexes=V._indexes,R},b=(W,V,Q)=>{for(var K=new Set,le=0,ge=j,se=0,Me=W.spaceSearches,ye=Me.length,Ae=0,ke=()=>{for(let Be=Ae-1;Be>=0;Be--)V._nextBeginningIndexes[L[Be*2+0]]=L[Be*2+1]},it=!1,k=0;k<ye;++k){U[k]=B;var ht=Me[k];if(ge=_(ht,V),Q){if(ge===j)continue;it=!0}else if(ge===j)return ke(),j;if(k!==ye-1){var Le=ge._indexes,vt=!0;for(let Be=0;Be<Le.len-1;Be++)if(Le[Be+1]-Le[Be]!==1){vt=!1;break}if(vt){var We=Le[Le.len-1]+1,Ze=V._nextBeginningIndexes[We-1];for(let Be=We-1;Be>=0&&Ze===V._nextBeginningIndexes[Be];Be--)V._nextBeginningIndexes[Be]=We,L[Ae*2+0]=Be,L[Ae*2+1]=Ze,Ae++}}le+=ge._score/ye,U[k]=ge._score/ye,ge._indexes[0]<se&&(le-=(se-ge._indexes[0])*2),se=ge._indexes[0];for(var yt=0;yt<ge._indexes.len;++yt)K.add(ge._indexes[yt])}if(Q&&!it)return j;ke();var dt=_(W,V,!0);if(dt!==j&&dt._score>le){if(Q)for(var k=0;k<ye;++k)U[k]=dt._score/ye;return dt}Q&&(ge=V),ge._score=le;var k=0;for(let st of K)ge._indexes[k++]=st;return ge._indexes.len=k,ge},S=W=>W.replace(/\p{Script=Latin}+/gu,V=>V.normalize("NFD")).replace(/[\u0300-\u036f]/g,""),M=W=>{W=S(W);for(var V=W.length,Q=W.toLowerCase(),K=[],le=0,ge=!1,se=0;se<V;++se){var Me=K[se]=Q.charCodeAt(se);if(Me===32)ge=!0;else{var ye=Me>=97&&Me<=122?Me-97:Me>=48&&Me<=57?26:Me<=127?30:31;le|=1<<ye}}return{lowerCodes:K,bitflags:le,containsSpace:ge,_lower:Q}},y=W=>{for(var V=W.length,Q=[],K=0,le=!1,ge=!1,se=0;se<V;++se){var Me=W.charCodeAt(se),ye=Me>=65&&Me<=90,Ae=ye||Me>=97&&Me<=122||Me>=48&&Me<=57,ke=ye&&!le||!ge||!Ae;le=ye,ge=Ae,ke&&(Q[K++]=se)}return Q},x=W=>{W=S(W);for(var V=W.length,Q=y(W),K=[],le=Q[0],ge=0,se=0;se<V;++se)le>se?K[se]=le:(le=Q[++ge],K[se]=le===void 0?V:le);return K},w=new Map,T=new Map,E=[],I=[],L=[],P=[],U=[],z=[],H=[],N=(W,V)=>{var Q=W[V];if(Q!==void 0)return Q;if(typeof V=="function")return V(W);var K=V;Array.isArray(V)||(K=V.split("."));for(var le=K.length,ge=-1;W&&++ge<le;)W=W[K[ge]];return W},D=W=>typeof W=="object"&&typeof W._bitflags=="number",F=1/0,B=-F,re=[];re.total=0;var j=null,ae=o(""),X=(W=>{var V=[],Q=0,K={},le=ge=>{for(var se=0,Me=V[se],ye=1;ye<Q;){var Ae=ye+1;se=ye,Ae<Q&&V[Ae]._score<V[ye]._score&&(se=Ae),V[se-1>>1]=V[se],ye=1+(se<<1)}for(var ke=se-1>>1;se>0&&Me._score<V[ke]._score;ke=(se=ke)-1>>1)V[se]=V[ke];V[se]=Me};return K.add=(ge=>{var se=Q;V[Q++]=ge;for(var Me=se-1>>1;se>0&&ge._score<V[Me]._score;Me=(se=Me)-1>>1)V[se]=V[Me];V[se]=ge}),K.poll=(ge=>{if(Q!==0){var se=V[0];return V[0]=V[--Q],le(),se}}),K.peek=(ge=>{if(Q!==0)return V[0]}),K.replaceTop=(ge=>{V[0]=ge,le()}),K})();return{single:s,go:r,prepare:o,cleanup:l}})}))(),1),Ul=i=>i.normalize("NFKC").toLowerCase(),up=new WeakMap;function Qb(i,e,t,n){let s=new Map(i.nodes.map(m=>[m.id,m])),r=new Map(i.groups.map((m,v)=>[m.id,v])),a=new Set;for(let m of i.nodes)m.parent!==void 0&&a.add(m.parent);let o=Cc([i],a,e),l=m=>{let v=[];for(let g=s.get(m);g;g=g.parent===void 0?void 0:s.get(g.parent)){if(o.has(g.id))return null;g.parent!==void 0&&v.push(g.parent)}return v},h=i.nodes.map(m=>({name:Fl.default.prepare(Ul(m.label)),id:Fl.default.prepare(Ul(m.id)),parentLabel:m.parent===void 0?null:s.get(m.parent)?.label??null})),c=new Map;function p(m){return i.nodes.map((v,g)=>{let f=i.layers[v.layer],_=m.index.get(v.id),b=m.coloring[v.layer],S=b===f.grouping?v.group:b&&v.groups&&Object.hasOwn(v.groups,b)?v.groups[b]:void 0,M=_===void 0?S===void 0?-1:r.get(S)??-1:m.base.nodes[_].group,y=i.groups[M]?.name??null,{name:x,id:w,parentLabel:T}=h[g],E={id:v.id,label:v.label,layer:f.id,layerName:f.name,groupName:y,parentLabel:T,color:m.groupColors[M]??m.theme.ungrouped,folded:_===void 0},I=Ul([f.name,y,T].filter(Boolean).join(" ")),L=c.get(I);return L||(L=Fl.default.prepare(I),c.set(I,L)),{result:E,order:g,name:x,id:w,context:L}})}let u=new WeakMap;function d(m){let v=u.get(m);return v||(v=p(m),u.set(m,v)),{rows:v,byId:s,path:l}}return{revision:t,locale:n,limit:e,forModel:d}}function Yp(i){let e=i.model,t=i.expansion.normal;if(!e||!t||i.disposed||i.active)return null;let{childLimit:n,dataRevision:s}=i.expansion,r=up.get(i);return r&&r.revision===s&&r.locale===i.locale&&r.limit===n||(r=Qb(t,n,s,i.locale),up.set(i,r)),r.forModel(e)}function eS(i,e,t={}){let n=Ul(e).trim(),s=Math.floor(t.limit??30);if(!n||!(s>0))return[];let r=Yp(i);if(!r)return[];let a=t.layer===void 0&&!t.visibleOnly?r.rows:r.rows.filter(({result:o})=>t.layer!==void 0&&o.layer!==t.layer?!1:t.visibleOnly?i.hidden.has(o.layer)?!1:!o.folded||t.visibleOnly==="expandable"&&!!r.path(o.id):!0);return[...Fl.default.go(n,a,{keys:["name","id","context"],limit:s,scoreFn(o){let{name:l,id:h}=o.obj;return l.target===n||h.target===n?1:l.target.startsWith(n)||h.target.startsWith(n)?.9+o.score*.09:o.score*(o[0].score||o[1].score?.88:.4)}})].sort((o,l)=>l.score-o.score||o.obj.order-l.obj.order).map(({obj:{result:o}})=>({...o,hidden:i.hidden.has(o.layer),limited:o.folded&&!r.path(o.id)}))}function dp(i,e){if(!i.model||i.active||i.disposed)return null;let t=i.model.index.get(e);if(t!==void 0)return{layer:i.model.base.nodes[t].layer,ancestors:[]};let n=Yp(i),s=n?.byId.get(e);if(!n||!s)return null;let r=n.path(e);return r&&{layer:s.layer,ancestors:r}}function tS(i,e,t,n){let s=i.state.scope,r=s?.plane;if(!r||!n.flat||!i.model)return;let a=i.renderer,o=a.pick(e.x,e.y,n,t),l=r.get(o);if(!l)return;let h=i.model.base.nodes[o].id,c=d=>{let m=a.rig.camera,v=new Y(2*d.x/a.width-1,1-2*d.y/a.height,0).unproject(m).sub(m.position);return v.multiplyScalar((Hs-m.position.y)/v.y).add(m.position)},p=d=>{let m=c(d).sub(c(e));return[l[0]+m.x,l[1]+m.z]},u=!1;return{move(d){if(i.state.scope!==s)return;let m=p(d);m.every(na)&&(u||zl(i,-1,d),u=!0,r.set(o,m),i.invalidate())},end(d){if(i.state.scope!==s||(u&&(r.set(o,l),i.invalidate()),!d))return;let[m,v]=p(d);Hc(i,{move:h,x:m,z:v})}}}var $p=i=>i.state.selected>=0&&i.model?i.model.base.nodes[i.state.selected]?.id??null:null,Zp=i=>i.state.group>=0&&i.model?i.model.data.groups[i.state.group]?.id??null:null;function Jp(i){let e=i.model,t={};return e?.data.layers.forEach((n,s)=>{let r=e.coloring[s];r!==void 0&&(t[n.id]=r)}),t}var Kp=i=>i.state.focusLayer!==null&&i.model?i.model.data.layers[i.state.focusLayer]?.id??null:null;function fp(i,e){let t=i.renderer.rig.camera.position,n=i.renderer.rig.controls.target,s={heroMix:qp(i.hero,rn(i).map(r=>r.id),i.follow).mix,follow:i.follow,hidden:i.hidden.list(rn(i)),expanded:i.expansion.expanded,colorBy:Jp(i),selected:$p(i),group:Zp(i),focus:Kp(i),spread:i.spread,camera:{position:[t.x,t.y,t.z],target:[n.x,n.y,n.z]}};return Object.assign(s,e)}function Uc(i,e){let t=e.layers();if(i.follow!==void 0&&e.setFollow(i.follow),i.spread!==void 0&&e.setSpread(i.spread),i.expanded!==void 0&&e.setExpanded(i.expanded),i.colorBy!==void 0&&e.setColorBy(i.colorBy),i.hidden!==void 0){let n=new Set(i.hidden);for(let s of t)n.has(s)||e.setLayerVisible(s,!0);for(let s of t)n.has(s)&&e.setLayerVisible(s,!1)}i.heroMix===void 0?e.arrange():e.setHeroMix(i.heroMix),i.focus!==void 0&&!e.hasHero()&&e.focusLayer(i.focus),i.group!==void 0&&e.highlightGroup(i.group),e.applySlots(i),i.selected!==void 0&&e.restoreSelected(i.selected),i.camera?e.flyTo(i.camera):e.reframe(),e.done()}function iS(i,e,t,n){return{layers:()=>rn(i).map(s=>s.id),hasHero:()=>i.hero.hero>=0,setFollow:s=>i.follow=s,setSpread:s=>i.spread=s,setExpanded:s=>e.setExpanded(s),setColorBy:s=>e.setColorBy(s),setLayerVisible:(s,r)=>{e.setLayerVisible(s,r)},setHeroMix:s=>{e.setHeroMix(s)},arrange:()=>Ut(i),focusLayer:s=>e.focusLayer(s),highlightGroup:s=>e.highlightGroup(s),applySlots:s=>t.apply(s),restoreSelected:n,flyTo:s=>{i.framing="manual",i.renderer.rig.fly({pos:s.position,target:s.target},0)},reframe:()=>{i.framing==="overview"&&e.shot("overview",{duration:0})},done:()=>{$e(i,"hero",e.hero),$e(i,"layers",e.layers)}}}var Jc=class{renderer;core;plugins;pointer;source=null;loop;viewTarget;background=new ub;job=0;pending=!1;lastLayout=null;queuedView=null;waiters=[];_inset={top:0,right:0,bottom:0,left:0};_idleRotate;reducedMotion=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(i,e={}){let t=e.locale??"en",n=Jl(e.theme);this.renderer=new lb(i,{theme:n,locale:t});let s=this.core={invalidate:()=>this.loop.request(),renderer:this.renderer,events:new $l,passive:new $l,options:e,hidden:new fb(e.hidden),expansion:new Hb(e.expanded,e.childLimit),reducedMotion:this.reducedMotion,state:{hover:-1,selected:-1,focusLayer:null,stage:null,spot:null,group:-1,time:0},model:null,styler:null,active:null,modeHover:-1,hero:Wp,follow:!!e.follow,secondaryScale:e.secondaryScale===void 0?.56:Math.min(1,Math.max(.2,e.secondaryScale)),spread:1,overlay:!1,framing:"overview",time:0,looks:null,disposed:!1,locale:t,messages:{...e.messages},theme:n,labels:Oc(e.labels),colorBy:gp(e.colorBy),stale:!1};this.renderer.labelLimit=pp(s.labels),this.renderer.labelMaxWidth=mp(s.labels),this.plugins=new Kb(s,{select:a=>this.select(a),followTo:(a,o)=>hp(s,a,o),text:(a,o)=>this.text(a,o),data:()=>this.source});let r=this.renderer.gl.domElement;this.pointer=new Bb(r,(a,o,l,h)=>this.renderer.pick(a,o,l,h),()=>s.looks,{hover:a=>{s.overlap||zl(s,a,this.pointer)},drag:(a,o,l)=>tS(s,a,o,l),click:(a,o)=>kb(s,a,o,this.pointer,(l,h)=>this.click(l,h)),double:a=>{if(s.overlap||s.subgraph)return;let o=Rn(s,a,!!s.active);o.expanded?this.expand(o.id,!1):o.folds>0&&this.expand(o.id,!0)}}),this._idleRotate=e.idleRotate??!0,this.renderer.rig.idleRotate=this._idleRotate&&!this.reducedMotion,this.renderer.rig.controls.addEventListener("start",()=>{jn(s),s.framing="manual",s.invalidate()}),this.loop=new jb(s,this.plugins,i),this.viewTarget=iS(s,this,this.plugins.views,a=>this.selectIndex(ea(s,a),"api",!1))}get locale(){return this.core.locale}get theme(){return this.core.theme}get messages(){return this.core.messages}text(i,e){return di(this.core.locale,i,e,this.core.messages)}setLocale(i,e){let t=this.core;if(t.disposed)return;t.locale=i,e!==void 0&&(t.messages={...e});let n=!!this.source&&!!t.expansion.baseLayout&&Uf(this.source);n&&(this.keepSelected(()=>{t.expansion.renormalize(Ds(this.source,Gs(t)).data),zs(t),t.model&&!t.active&&this.renderer.setBase(t.model.renderer)}),Ut(t),this.plugins.notify("model")),$e(t,"locale",i),n&&($e(t,"layers",this.layers),!t.active&&t.model&&(t.state.hover>=0&&$e(t,"hover",{...Rn(t,t.state.hover,!1),pointer:{x:this.pointer.x,y:this.pointer.y}}),t.state.selected>=0&&$e(t,"select",{node:Rn(t,t.state.selected,!1),source:"api",pointer:null})))}setTheme(i={}){let e=this.core;e.disposed||(e.theme=Jl(i),this.renderer.setTheme(e.theme),this.source&&e.expansion.baseLayout&&(this.keepSelected(()=>{e.expansion.renormalize(Ds(this.source,Gs(e)).data),zs(e),e.model&&!e.active&&this.renderer.setBase(e.model.renderer)}),Ut(e)),this.plugins.notify("theme"),$e(e,"theme",e.theme))}get labels(){return Oc(this.core.labels)}setLabels(i={}){let e=this.core;e.disposed||(e.labels=Oc(i),this.renderer.labelLimit=pp(e.labels),this.renderer.labelMaxWidth=mp(e.labels),e.model&&(e.styler=new Rc(e.model,e.labels)),e.invalidate())}get colorBy(){return Jp(this.core)}setColorBy(i={}){let e=this.core;if(e.disposed)return;let t=JSON.stringify(this.colorBy);if(e.colorBy=gp(i),!e.model||pc(e.model.data,e.colorBy).every((r,a)=>r===e.model.coloring[a]))return;this.keepSelected(()=>zs(e));let n=e.model,s=n&&e.state.group>=0?n.data.groups[e.state.group]:void 0;n&&s&&!n.coloring.includes(s.grouping)&&(e.state.group=-1),e.model&&!e.active&&this.renderer.setBase(e.model.renderer),Ut(e),this.plugins.notify("model"),JSON.stringify(this.colorBy)!==t&&$e(e,"colorBy",this.colorBy)}use(i){return this.plugins.use(i)}get mode(){return this.core.active?.owner??null}get data(){return this.source}get layoutInfo(){return this.lastLayout&&{...this.lastLayout}}ready(){return this.pending?new Promise(i=>this.waiters.push(i)):Promise.resolve()}on(i,e,t){return Ip(this.core,i,e,t)}setData(i){let e=this.core;if(e.disposed)return[];let t=performance.now(),{data:n,issues:s}=Ds(i,Gs(e));if(s.some(Ec))return s;_i(e);let r=++this.job;this.pending&&this.background.cancel();let a=$r(n),o=Hp(a),l=Vp(e,a,s),h=!l&&Xb(e,a)&&this.background.available;if(this.loop.pendingWarmup=null,!this.source&&o>=300){let u=a.layers.reduce((d,m)=>d+(m.edges?.length??0),a.links.length);h?this.loop.pendingWarmup={nodes:o,edges:u}:this.loop.paused||this.renderer.warmup(o,u)}if(!h)return this.show(i,n,a,l??$n(a,ta(e,a))),this.applyQueuedView(),this.settle({pending:!1,worker:!1,nodes:o,ms:performance.now()-t}),s;let c=Gs(e);this.pending=!0,this.lastLayout={pending:!0,worker:!0,nodes:o,ms:0},$e(e,"layout",{...this.lastLayout});let p=()=>$n(a,ta(e,a));return this.background.run(a,ta(e,a)).then(u=>({layout:u,worker:!0}),u=>u instanceof Pp||e.disposed||r!==this.job?null:{layout:p(),worker:!1}).then(u=>{if(!u||r!==this.job||e.disposed)return;let d=Gs(e),m=d.palette===c.palette&&d.locale===c.locale&&d.nodeStyles===c.nodeStyles?n:Ds(i,d).data;this.show(i,m,m===n?a:$r(m),u.layout),this.applyQueuedView(),this.settle({pending:!1,worker:u.worker,nodes:o,ms:performance.now()-t})}).catch(u=>{r!==this.job||e.disposed||(this.queuedView=null,this.settle({pending:!1,worker:!0,nodes:o,ms:performance.now()-t,error:u instanceof Error?u.message:String(u)}),console.error(u))}),s}show(i,e,t,n){let s=this.core;this.source=i,this.plugins.dropMode(),s.expansion.load(e,t,n),zs(s);let r=s.model,a=r.data.layers,o=s.options.hero===void 0?-1:a.findIndex(l=>l.id===s.options.hero);s.hero=qb(a.length,o,r.renderer.anchor),s.hero.hero>=0&&s.options.heroMix&&(s.hero=Xp(s.hero,a.map(l=>l.id),s.options.heroMix,Wt(s))),s.hidden.keepOne(a,r.renderer.anchor),s.hero=Gl(s.hero,Wt(s)),s.hero={...s.hero,home:s.hero.hero},s.hidden.resetPresence(a),s.overlay=!1,s.state={hover:-1,selected:-1,focusLayer:null,stage:null,spot:null,group:-1,time:s.time},this.renderer.setBase(r.renderer),Ut(s),this.shot("overview",{duration:0}),$e(s,"hero",this.hero),$e(s,"layers",this.layers),$e(s,"expanded",this.expanded),$e(s,"colorBy",this.colorBy)}applyQueuedView(){let i=this.queuedView;this.queuedView=null,i&&Uc(i,this.viewTarget)}settle(i){this.loop.pendingWarmup=null,this.pending=!1;let e=this.waiters.splice(0);i?(this.lastLayout=i,$e(this.core,"layout",{...i})):this.lastLayout?.pending&&(this.lastLayout={...this.lastLayout,pending:!1,error:"disposed"});for(let t of e)t()}get expanded(){return this.core.expansion.expanded}setExpanded(i){this.changeExpansion(i,!1)}changeExpansion(i,e,t){let n=this.core;if(n.disposed||!n.expansion.set(i)||!n.expansion.normal)return;let s=n.model,r=n.expansion.ids;if(e||_i(n),$e(n,"expanded",this.expanded),this.plugins.claimExpand()){n.stale=!0;return}let a=s===n.model&&r===n.expansion.ids;this.keepSelected(()=>zs(n,a?t:void 0),e),n.model&&(this.renderer.setBase(n.model.renderer),n.state.hover=-1,$e(n,"hover",null),this.plugins.notify("model"),Ut(n),!e&&n.framing==="overview"&&this.shot("overview",{duration:.6}))}expand(i,e=!0){this.setExpanded(this.core.expansion.toggled(i,e))}get view(){return fp(this.core,this.plugins.views.read())}setView(i){_i(this.core),this.core.disposed||(this.pending?this.queuedView={...this.queuedView,...i}:Uc(i,this.viewTarget))}get layers(){return kc(this.core)}setLayerVisible(i,e){let t=this.core,n=()=>this.layers.find(r=>r.id===i)??null;if(t.disposed||t.hidden.set(rn(t),i,e)!=="changed")return n();_i(t);let s=t.hero.hero;return t.hero=Gl(t.hero,Wt(t)),Ut(t),this.plugins.notify("hidden"),t.framing==="overview"&&this.shot("overview",{duration:.6}),$e(t,"layers",this.layers),t.hero.hero!==s&&$e(t,"hero",this.hero),n()}get hero(){return Zc(this.core)}setHeroMix(i){return this.core.disposed||Jb(this.core,i),this.hero}setHero(i){return this.core.disposed||cp(this.core,i),this.hero}get follow(){return this.core.follow}setFollow(i){return this.core.disposed||(this.core.follow=i,$e(this.core,"hero",this.hero)),this.hero}get idleRotate(){return this._idleRotate&&!this.reducedMotion}setIdleRotate(i){this.core.disposed||(this._idleRotate=!!i,this.renderer.rig.idleRotate=this.idleRotate,this.core.invalidate())}focusLayer(i){let e=this.core;if(e.disposed)return;if(e.hero.hero>=0){i===null?Vl(e,e.hero.home,"overview"):cp(e,i);return}let t=i===null?-1:e.model?.data.layers.findIndex(s=>s.id===i)??-1,n=t>=0?t:null;e.overlay=!1,e.state.focusLayer=n,$e(e,"focus",n===null?null:i),Ut(e),n===null?this.shot("overview"):an(e,"layer",1.3,n)}get spread(){return this.core.spread}setSpread(i){if(this.core.disposed)return;this.core.spread=i;let e=this.core.overlay&&this.core.framing==="top";this.core.overlay=!1,Ut(this.core),e?this.shot("overview"):this.core.state.scope&&this.core.framing==="plugin"&&Pn(this.core,this.reducedMotion?0:.25),this.core.invalidate()}get inset(){return{...this._inset}}setInset(i){if(this.core.disposed)return;let e=t=>typeof t=="number"&&Number.isFinite(t)&&t>0?t:0;this._inset={top:e(i.top),right:e(i.right),bottom:e(i.bottom),left:e(i.left)},this.renderer.setInset(this._inset),this.core.invalidate()}get selected(){return $p(this.core)}get focus(){return Kp(this.core)}get group(){return Zp(this.core)}highlightGroup(i){if(this.core.disposed)return;let e=this.core.model,t=e?.data.groups??[],n=o=>o.id.slice(o.id.indexOf("/")+1)===i,s=new Set(e?.coloring.filter((o,l)=>o!==e.data.layers[l].grouping)),r=new Set(e?.coloring),a=i?t.findIndex(o=>o.id===i):-1;for(let o of[s,r,null])i&&a<0&&(a=t.findIndex(l=>n(l)&&(!o||o.has(l.grouping))));this.core.state.group=a,this.core.invalidate()}select(i){this.core.disposed||this.selectIndex(ea(this.core,i),"api",!0)}nodeDetails(i=this.selected){return this.pending?null:Gb(this.core,i)}get exploration(){return this.core.exploration?.result??null}get explorationTypes(){let i=this.core,e=i.model,t=new Map;if(!e||this.pending||i.active||i.disposed)return t;let n=Wt(i);return e.edgeSpec.forEach((s,r)=>{let{s:a,t:o}=e.base.edges[r];if(n.has(e.base.nodes[a].layer)||n.has(e.base.nodes[o].layer))return;let l=s?s.type??null:void 0,h=s?.label||l||"";t.set(l,l&&t.has(l)&&t.get(l)!==h?l:h)}),t}focusNeighborhood(i,e){return this.pending||i!==1&&i!==2?null:Nc(this.core,i,null,e)}findPath(i=null,e){return this.pending?null:Nc(this.core,null,i,e)}selectPath(i){return this.pending?null:Nl(this.core,i)}comparePaths(i=!0){let e=this.exploration;return this.pending||!e||e.pathIndex<0?null:!!e.comparison===i?e:Nl(this.core,e.pathIndex,{compare:i})}savePath(){return this.pending?null:Tb(this.core)}async exportPathImage(){return this.pending||!this.exploration?.nodes.length||this.exploration.pathIndex<0?null:op(this.core,this.explorationTypes)}restorePath(i){if(this.pending||!Fp(i))return null;let e=this.core,t=Ab(e,i);if(!t)return null;this.restoreProjection(i,t.model,{selected:i.source,focus:null});let{result:n,routes:s,index:r,compare:a}=t;return e.exploration={result:n,routes:s,restore:Ol(e)},Nl(e,r,{compare:a})}get subgraph(){return this.core.subgraph?.result??null}startSubgraph(i){return this.pending?null:ap(this.core,i)}editSubgraph(i){let e=this.core;if(this.pending||!e.subgraph||!e.model||!i)return null;if(typeof i=="object"&&"toggle"in i&&!e.model.index.has(i.toggle)){let t=dp(e,i.toggle);if(!t||Wt(e).has(t.layer))return null;let n=[...e.expansion.ids];return this.changeExpansion([...n,...t.ancestors],!0),Hc(e,i,n)}if(i==="undo"){let t=e.subgraph.history.at(-1)?.expanded;t&&this.changeExpansion(t,!0)}return Hc(e,i)}saveSubgraph(){return Lb(this.core)}async exportSubgraphImage(i={}){return this.pending||!this.subgraph?.nodes.length?null:op(this.core,void 0,i)}restoreProjection(i,e,t={}){let n=this.core.model;_i(this.core),this.changeExpansion(i.expanded,!1,n===this.core.model?e:void 0),Uc({...t,hidden:i.hidden},this.viewTarget)}restoreSubgraph(i){let e=!this.pending&&Ib(this.core,i);return e?(this.restoreProjection(e.value,e.model),ap(this.core,[],e.value)):null}clearExploration(){_i(this.core,this.core.reducedMotion?0:.45)}searchNodes(i,e){return this.pending?[]:eS(this.core,i,e)}locateNode(i){let e=this.core,t=!this.pending&&dp(e,i);if(!t||!e.model)return null;_i(e);let n=this.job,s=Ol(e),{selected:r,heroMix:a,hidden:o}=fp(e,{}),l=[...e.expansion.ids],h=e.reducedMotion?0:.55;e.framing="manual",e.state.hover>=0&&zl(e,-1,this.pointer),this.setLayerVisible(e.model.data.layers[t.layer].id,!0),t.ancestors.length&&this.setExpanded([...l,...t.ancestors]);let c=e.model.index.get(i),p=e.model.layout.nodes.get(i);if(c===void 0||!p)return null;Vl(e,t.layer,"none");let u=Lp([{layer:t.layer,x:p.x,z:p.z}],e.renderer);e.renderer.rig.fit(u,{elevation:.72,margin:2.6,duration:h}),this.selectIndex(c,"api",!1);let d=!1;return()=>{d||e.disposed||e.active||this.job!==n||(d=!0,e.framing="manual",this.setView({hidden:o,expanded:l,heroMix:a,selected:r}),s(h))}}selectIndex(i,e,t,n=i,s=this.pointer){let r=this.core;_i(r),r.state.selected=i,t&&i>=0&&r.model&&hp(r,r.model.base.nodes[i].layer,"overview");let a=e==="pointer"?{x:s.x,y:s.y,hit:n>=0&&r.model?r.model.base.nodes[n].id:null}:null;$e(r,"select",{node:i>=0&&r.model?Rn(r,i,!1):null,source:e,pointer:a})}click(i,e){let t=this.core;if(t.subgraph&&t.model){let r=t.state.scope;i>=0&&(r.rank[i]>0||r.picking&&r.rank[i]===0)&&this.editSubgraph({toggle:t.model.base.nodes[i].id});return}let n=t.exploration?.result;if(!t.active&&t.model&&i>=0&&n?.hops===null&&!n.nodes.length){this.findPath(t.model.base.nodes[i].id,n.filter);return}if(!t.active)return this.selectIndex(i===t.state.selected?-1:i,"pointer",!0,i,e);t.active.mode.select?.(i);let s=i>=0?Rn(t,i,!0):null;$e(t,"select",{node:s,source:"pointer",pointer:{x:e.x,y:e.y,hit:s?.id??null}})}keepSelected(i,e=!1){let t=this.core,n=t.state.selected>=0?t.model?.base.nodes[t.state.selected]?.id:void 0;i(),t.state.selected=ea(t,n);let s=t.exploration?.result;s&&Nc(t,s.hops,s.target,s.filter,!0),t.subgraph&&!e&&$c(t,t.subgraph.result)}shot(i,e={}){if(this.core.disposed)return;let t=i==="layer"?Wc(this.core,e.layer):void 0;t!==-1&&(_i(this.core),jn(this.core),an(this.core,i,e.duration??1.3,t))}dispose(){this.core.disposed||(this.core.disposed=!0,this.core.exploration=void 0,this.core.subgraph=void 0,this.core.state.scope=void 0,jn(this.core),this.background.cancel(),this.settle(null),this.loop.stop(),this.pointer.detach(),this.plugins.dispose(),this.core.events.clear(),this.core.passive.clear(),this.renderer.dispose())}};function Oc(i={}){let e={};return i.mode!==void 0&&(e.mode=i.mode),i.layers&&(e.layers={...i.layers}),i.types&&(e.types={...i.types}),i.nodes&&(e.nodes={...i.nodes}),i.max!==void 0&&(e.max=i.max),i.maxWidth!==void 0&&(e.maxWidth=i.maxWidth),e}var nS=160;function pp(i){return typeof i.max=="number"&&Number.isFinite(i.max)&&i.max>=0?Math.floor(i.max):nS}var sS=160;function mp(i){return typeof i.maxWidth=="number"&&i.maxWidth>=0&&!Number.isNaN(i.maxWidth)?Number.isFinite(i.maxWidth)?i.maxWidth:0:sS}function gp(i={}){let e={};for(let[t,n]of Object.entries(i??{}))typeof n=="string"&&(e[t]=n);return e}window.Strata=Jc;window.layoutStrata=$n;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

kgstrata/dist/chunks/engine-DP7PoLFd.js:
  (*! fuzzysort
  MIT License
  
  Copyright (c) 2018 Stephen Kamenar
  
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  
  *)
*/
