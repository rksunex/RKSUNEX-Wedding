<?php
use Illuminate\Support\Facades\{Artisan,DB,Hash};
use Illuminate\Support\Str;

// Account sirf trusted server operator banata hai. Password terminal history mein nahi jaata.
Artisan::command('studio:account {email} {--owner}', function () {
    $email = Str::lower(trim($this->argument('email')));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || DB::table('accounts')->where('email',$email)->exists()) {
        $this->error('Email invalid or already registered.');
        return 1;
    }
    $secret = $this->secret('Choose a unique 12–72 byte password');
    if (strlen($secret ?? '') < 12 || strlen($secret) > 72) {
        $this->error('Password length invalid.');
        return 1;
    }
    DB::table('accounts')->insert(['email'=>$email,'password'=>Hash::make($secret),'owner'=>$this->option('owner')]);
    $this->info('Account ready.');
});
