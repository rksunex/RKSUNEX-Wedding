<?php
// Is command ko frontend build ke baad chalayein.
$root = __DIR__.'/../studio/public/';
foreach (['*.css','*.js','art/*'] as $glob) {
    foreach (glob($root.$glob) as $file) {
        $target = __DIR__.'/public/'.substr($file,strlen($root));
        if (!is_dir(dirname($target))) mkdir(dirname($target),0755,true);
        if (!copy($file,$target)) exit(1);
    }
}
