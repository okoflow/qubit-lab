<?php

declare(strict_types=1);

arch('the application uses strict types')
    ->expect('App')
    ->toUseStrictTypes();

arch('application classes are final')
    ->expect('App')
    ->classes()
    ->toBeFinal();

arch('debug functions do not stay in the code')
    ->expect(['dd', 'ddd', 'dump', 'var_dump', 'print_r', 'ray'])
    ->not->toBeUsed();
