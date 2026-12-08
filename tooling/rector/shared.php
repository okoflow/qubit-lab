<?php

declare(strict_types=1);

use Rector\CodeQuality\Rector\If_\ConsecutiveNullCompareReturnsToNullCoalesceQueueRector;
use Rector\Config\RectorConfig;
use Rector\Configuration\RectorConfigBuilder;
use Rector\DeadCode\Rector\ClassConst\RemoveUnusedPrivateClassConstantRector;
use Rector\DeadCode\Rector\ClassMethod\RemoveUnusedPrivateMethodRector;
use Rector\DeadCode\Rector\ClassMethod\RemoveUselessParamTagRector;
use Rector\DeadCode\Rector\ClassMethod\RemoveUselessReturnTagRector;
use Rector\DeadCode\Rector\Property\RemoveUnusedPrivatePropertyRector;
use Rector\DeadCode\Rector\Property\RemoveUselessVarTagRector;
use Rector\TypeDeclaration\Rector\StmtsAwareInterface\SafeDeclareStrictTypesRector;
use RectorLaravel\Rector\StaticCall\DispatchToHelperFunctionsRector;
use RectorLaravel\Set\LaravelSetList;

return static function (string $directory, array $patterns = ['tooling/rector', 'app', 'bootstrap/app.php', 'config', 'routes', 'tests']): RectorConfigBuilder {
    $paths = array_merge(...array_map(
        static fn (string $pattern): array => glob(sprintf('%s/%s', $directory, $pattern), GLOB_BRACE) ?: [],
        $patterns,
    ));

    return RectorConfig::configure()
        ->withPaths($paths)
        ->withSkip([
            ConsecutiveNullCompareReturnsToNullCoalesceQueueRector::class,
            DispatchToHelperFunctionsRector::class,
            RemoveUnusedPrivateClassConstantRector::class,
            RemoveUnusedPrivateMethodRector::class,
            RemoveUnusedPrivatePropertyRector::class,
            RemoveUselessParamTagRector::class,
            RemoveUselessReturnTagRector::class,
            RemoveUselessVarTagRector::class,
            SafeDeclareStrictTypesRector::class,
        ])
        ->withPhpSets()
        ->withComposerBased(laravel: true)
        ->withPreparedSets(
            deadCode: true,
            codeQuality: true,
            privatization: true,
        )
        ->withSets([
            LaravelSetList::LARAVEL_CODE_QUALITY,
            LaravelSetList::LARAVEL_COLLECTION,
        ])
        ->withCache(sprintf('%s/.rector.cache', $directory));
};
