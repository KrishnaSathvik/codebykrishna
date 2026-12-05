# Metrics and data contracts

A metric definition states: name; numerator/denominator; null handling; date field/time zone; grain; aggregation; filters; units; source; freshness. Distinguish transactions vs unique customers, total vs average, period vs cumulative, and missing values vs zero. Avoid percentages without denominators and revenue without currency.

Example fixture (illustrative): orders [10, 20, 30] => total orders 60; filtered last two entries => 50. Use unit tests for filters and aggregations.
