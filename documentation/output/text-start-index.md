# Output text start index

We can output the start-index (in the original text) of a rule by simply using the `textStartIndex` keyword.  For instance, the following rule:

```Python
rule main = "a"+ m:(("b" | "c")+ => textStartIndex) ("3".."6")+ => m;
```

will match "aaabcbcbc345" and output `3`.

[Go back to online documentation](../README.md)
