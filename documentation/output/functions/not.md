# Not Output function

Returns `true` iif the output is `false`, otherwise returns `true`.

For instance, the following grammar:

```Python
rule main = "a"* => not(isNull(firstOrNull(output)));
```

would match "aaa" text and output `true` and would match "" and output `false`.


---
[Go back to online documentation](../../README.md)