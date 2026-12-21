# IsNull Output function

Returns `true` iif the output is `null`, otherwise returns `false`.

For instance, the following grammar:

```Python
rule main = "a"* => isNull(firstOrNull(output));
```

would match "aaa" text and output `false` and would match "" and output `true`.


---
[Go back to online documentation](../../README.md)