using System;
using System.Collections.Generic;
using System.Collections.Immutable;

namespace GramParserLib.Output
{
    internal class TextStartIndexOutput : IRuleOutput
    {
        private TextStartIndexOutput()
        {
        }

        public static IRuleOutput Instance { get; } = new TextStartIndexOutput();

        object? IRuleOutput.ComputeOutput(SubString text, Lazy<object?> lazyDefaultOutput)
        {
            return text.Offset;
        }
    }
}